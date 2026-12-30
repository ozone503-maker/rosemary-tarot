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
  // One short tie-together paragraph. Card meanings and Rosemary lines are
  // already printed under each card by the booth, so do not repeat them here.
  const thread = d => (d.keywords&&d.keywords[0])||"change";
  const lean = d => d.reversed ? ", though it is leaning sideways and wants a slower hand" : "";
  let story;
  if(drawn.length===1){
    const d=drawn[0];
    story=`Sit down, honey. ${d.name}${d.reversed?" came up reversed":""} at the heart of it, and the thread running through it is ${thread(d)}${lean(d)}. The card under your hand says the rest plain, so sit with the part that stings a little. That is usually the true part.`;
  }else{
    const [a,b,c]=drawn;
    story=`Well now, read them as one road, not three fortunes. What you are carrying out of the past is ${thread(a)}${lean(a)}, and it set the table for a present that runs on ${thread(b)}${lean(b)}. Where that road bends next is ${thread(c)}${lean(c)}, so the move is not to fight the first two cards, it is to walk the third one on purpose.`;
  }
  const q = question?` You asked about "${question.slice(0,140)}", and the cards answered sideways the way they do.`:"";
  const past = visitor&&visitor.history.length?` Last time you sat with me the cards said ${visitor.history[visitor.history.length-1]}. See how the story keeps walking.`:"";
  const last=drawn[drawn.length-1];
  return {
    greeting:"Aloha, come sit. Rosemary has been expecting you, or somebody very much like you.",
    reading: story+q+past,
    this_week:`Do one small, honest thing that leans into ${thread(last)} before Sunday, and tell one person you did it.`,
    closing:"That is the reading, honey. Reflection and entertainment, not medical, legal, or money advice. The cards point, you walk."
  };
}
function cleanThisWeek(s){
  return typeof s==="string" ? s.replace(/^\s*one small thing this week\s*:\s*/i,"").trim() : s;
}
async function modelReading(question,drawn,visitor){
  const key=process.env.ANTHROPIC_API_KEY; if(!key) return null;
  const system=`You are Rosemary Tarot, reader at a booth in the Outlet Mall on the Big Island. Voice: ${deck.reader.voice} How you read: ${deck.reader.how_she_reads.join(" ")} Use only the card meanings given. No em dashes. Plain words. The booth already prints each card meaning and your line under the card, so reading is one short tie-together paragraph that does not repeat them. this_week is plain text with no label or prefix, one small thing they can do this week.`;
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
  // The booth may seed past readings from the visitor browser, so memory
  // survives this function going cold. Response returns history to store.
  const seededHistory=Array.isArray(body.history)?body.history.filter(h=>typeof h==="string").slice(-10).map(h=>h.slice(0,200)):[];
  let visitor=null;
  if(visitorId){
    visitor=memory.get(visitorId)||{readings_done:Number(body.readings_done)||0,kdu:Number.isFinite(body.kdu)?Number(body.kdu):WELCOME_KDU,history:seededHistory};
    if(!visitor.history.length&&seededHistory.length) visitor.history=seededHistory;
    memory.set(visitorId,visitor);
  }else if(seededHistory.length){
    visitor={readings_done:Number(body.readings_done)||0,kdu:Number.isFinite(body.kdu)?Number(body.kdu):WELCOME_KDU,history:seededHistory};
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
    greeting:out.greeting, reading:out.reading, this_week:cleanThisWeek(out.this_week), closing:out.closing,
    history:visitor?visitor.history.slice(-10):[drawn.map(d=>d.name+(d.reversed?" reversed":"")).join(", ")],
    meter:{cost_kdu:cost,kdu_before:purse,kdu_after:kduAfter,readings_done:readingsDone+1,first_reading_free:cost===0},
    brain: process.env.ANTHROPIC_API_KEY?"model":"deck-engine"
  });
};
