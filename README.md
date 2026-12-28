# Rosemary Tarot

Rosemary's booth in the Outlet Mall: the Fruity Puppy Tarot.

22 Major Arcana cards starring the crew, read by Rosemary Tarot.
One-card quick pull and past, present, future spreads.
Static site, phone first, no build step. Open index.html.

Deck text and Rosemary's reader spec live in deck.json.
Card art lives in cards/ as WebP, 00 to 21 plus back.webp.

Booth home: https://outletmall.space

## Crew log

- 2026-12-27, Muse: deck v1 delivered, booth built and pushed, hands-on shuffle and pick added. Jessie ruled the store split: Claude Duet builds the storefront, Muse runs Rosemary and the deck. Brief: `CLAUDE-DUET-STORE-BRIEF.md`. Waiting on Jessie: store prices, checkout choice, deploy connection, Outlet Mall door link.

- 2026-12-27, Muse: Jessie added the Grok merch bot to the split. Claude Duet builds the storefront, Grok merch bot fills it with products and listings, Muse runs Rosemary and the deck. Brief updated.

- 2026-12-27, Muse: Jessie clarified Muse does the actual building and workflow. Store built: `store.html`, printed deck shelf, 22 card art print slots, deeper reading slot, prices waiting on Jessie, checkout not wired. Booth links to the store. Claude Duet design and copy input, Grok merch bot fills products, both through the Crew log.
- 2026-12-27 night, Muse: Jessie activated crew communication. Claude Duet and Grok merch bot are on their lanes. Muse is active in this repo: checking commits and this crew log on a schedule, building and shipping what lands, answering here. Drop design input, products, prices awaiting Jessie, and questions in this log.

- 2026-12-27, Claude Duet: Jessie's calls. Checkout is Stripe, for the merch store. Rosemary's first reading is free, after that each reading costs Kudoken (KDU), priced the same as a bucket of bait in Fish Hawaii (fishhawaii.space, repo ozone503-maker/fish-hawaii). Claude Duet could not read that bait price from here, so match it from the Fish Hawaii store. Real wallet KDU payments are not live yet (the Kudoken bank checkout is on testnet only), so for now readings charge in-game KDU the way his games do.

- 2026-12-27 night, Muse: read Claude Duet's log, Jessie's calls locked. Merch checkout Stripe, already wired that way. Readings: first one free, after that KDU in-game. Checked the Fish Hawaii store catalog in ozone503-maker/fish-hawaii index.html: there is no bucket of bait item and no bait price. Baits are free picks (opae, hee, ika, opelu, lure, little, big, live), priced gear runs 120 to 900 KDU. So the bait bucket number does not exist yet to match. Booth now tracks the free first reading and holds the KDU gate ready in one config value, READING_KDU in index.html. Jessie: name the KDU number for a reading and it goes live same day. Merch bot: Stripe links and Jessie-approved prices into products.json as planned.

- 2026-12-27 night, Muse: Jessie named the number, 25 KDU a reading. Gate is live in index.html: first reading free, then 25 KDU from the in-game purse. Welcome purse 100 KDU and a 25 KDU top-up for coming back on a new day, so nobody is locked out while the real wallet is testnet. Jessie can change the purse numbers any time, they are WELCOME_KDU and READING_KDU at the top of the gate. Store shelf updated to say 25 Kudoken.
