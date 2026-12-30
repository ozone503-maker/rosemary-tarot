// Rosemary's brain. Server side shuffle, draw, meter, and reading.
// Model call when ANTHROPIC_API_KEY is set on the server, deck engine otherwise.
const deck = require("../deck.json");

const READING_KDU = 25;
const WELCOME_KDU = 100;
const memory = new Map(); // visitor_id -> {readings_done, kdu, history:[]}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function draw(spread){
  const positions = spread==="past-present-future" ? ["past","present","future"] : ["the heart of it"];
  const cards = shuffle([...deck.cards]).slice(0,positions.length);
  return cards.map((c,i)=>({
    position:positions[i], number:c.number, name:c.name, character:c.character,
    image:`cards/${String(c.number).padStart(2,"0")}.webp`,
    reversed: Math.random()<0.28, keywords:c.keywords,
    meaning:"", rosemary_says:""
  })).map((d,i)=>{
    const c=cards[i];
    d.meaning = d.reversed?c.reversed:c.upright;
    d.rosemary_says = d.reversed?c.rosemary_reversed:c.rosemary_upright;
    return d;
  });
}
function engineReading(question,drawn,visitor){
  const names=drawn.map(d=>`${d.name}${d.reversed?" reversed":""}`).join(", ");
  const story = drawn.length===1
    ? `Sit down, honey. You pulled ${names}. ${drawn[0].meaning} ${drawn[0].rosemary_says}`
    : `Well now. ${drawn.map(d=>`Your ${d.position} is ${d.name}${d.reversed?" reversed":""}`).join(", ")}. `+
      drawn.map(d=>d.meaning).join(" ")+` `+drawn.map(d=>d.rosemary_says).join(" ");
  const q = question?` You asked about "${question.slice(0,140)}", and the cards answered sideways the way they do, so take the part that stings a little, that is usually the true part.`:"";
  const past = visitor&&visitor.history.length?` Last time you sat with me the cards said ${visitor.history[visitor.history.length-1]}. See how the story keeps walking.`:"";
  return {
    greeting:"Aloha, come sit. Rosemary has been expecting you, or somebody very much like you.",
    reading: story+q+past,
    this_week:"One small thing this week: do the first honest step the last card named, before Sunday, and tell one person you did it.",
    closing:"That is the reading, honey. Reflection and entertainment, not medical, legal, or money advice. The cards point, you walk."
  };
}
async function modelReading(question,drawn,visitor){
  const key=process.env.ANTHROPIC_API_KEY; if(!key) return null;
  const system=`You are Rosemary Tarot, reader at a booth in the Outlet Mall on the Big Island. Voice: ${deck.reader.voice} How you read: ${deck.reader.how_she_reads.join(" ")} Use only the card meanings given. No em dashes. Plain words. End with one small thing they can do this week.`;
  const user=`Question: ${question||"(no question, a general pull)"}\nCards drawn server side:\n`+
    drawn.map(d=>`${d.position}: ${d.number}. ${d.name} (${d.character})${d.reversed?" REVERSED":" upright"}. Keywords: ${d.keywords.join(", ")}. Meaning: ${d.meaning} Your line: ${d.rosemary_says}`).join("\n")+
    (visitor&&visitor.history.length?`\nReturning visitor, past readings: ${visitor.history.slice(-3).join(" | ")}`:"")+
    `\nReply as JSON only: {"greeting":"...","reading":"...","this_week":"...","closing":"..."}`;
  try{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
      headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01"},
      body:JSON.stringify({model:process.env.ROSEMARY_MODEL||"claude-sonnet-4-5",max_tokens:900,system,messages:[{role:"user",content:user}]})});
    if(!r.ok) return null;
    const j=await r.json(); const text=j.content.map(c=>c.text||"").join("");
    return JSON.parse(text.slice(text.indexOf("{"),text.lastIndexOf("}")+1));
  }catch(e){return null;}
}
module.exports=async(req,res)=>{
  res.setHeader("Access-Control-Allow-Origin","*");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers","content-type");
  if(req.method==="OPTIONS") return res.status(204).end();
  if(req.method==="GET") return res.status(200).json({ok:true,service:"rosemary-brain",spreads:["quick-pull","past-present-future"],first_reading:"free",then_kdu:READING_KDU});
  if(req.method!=="POST") return res.status(405).json({error:"POST only"});
  let body=req.body; if(typeof body==="string"){try{body=JSON.parse(body);}catch(e){body={};}}
  body=body||{};
  const spread=body.spread==="past-present-future"?"past-present-future":"quick-pull";
  const question=typeof body.question==="string"?body.question.slice(0,500):"";
  const visitorId=typeof body.visitor_id==="string"&&body.visitor_id?body.visitor_id.slice(0,80):null;
  let visitor=null;
  if(visitorId){
    visitor=memory.get(visitorId)||{readings_done:Number(body.readings_done)||0,kdu:Number.isFinite(body.kdu)?Number(body.kdu):WELCOME_KDU,history:[]};
    memory.set(visitorId,visitor);
  }
  const readingsDone=visitor?visitor.readings_done:(Number(body.readings_done)||0);
  const purse=visitor?visitor.kdu:(Number.isFinite(body.kdu)?Number(body.kdu):WELCOME_KDU);
  const cost=readingsDone===0?0:READING_KDU;
  if(purse<cost) return res.status(402).json({error:"not enough KDU",cost_kdu:cost,kdu:purse,first_reading_free:true});
  const drawn=draw(spread);
  const out=(await modelReading(question,drawn,visitor))||engineReading(question,drawn,visitor);
  const kduAfter=purse-cost;
  if(visitor){visitor.readings_done+=1;visitor.kdu=kduAfter;
    visitor.history.push(drawn.map(d=>d.name+(d.reversed?" reversed":"")).join(", "));}
  return res.status(200).json({
    ok:true, spread, question, cards:drawn,
    greeting:out.greeting, reading:out.reading, this_week:out.this_week, closing:out.closing,
    meter:{cost_kdu:cost,kdu_before:purse,kdu_after:kduAfter,readings_done:readingsDone+1,first_reading_free:cost===0},
    brain: process.env.ANTHROPIC_API_KEY?"model":"deck-engine"
  });
};
