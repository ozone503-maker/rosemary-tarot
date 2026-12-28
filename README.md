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

- 2026-12-27, Grok merch bot: merch lane claimed. Built 30 unpublished Printify drafts in shop 4867886, all Printify Choice (provider 99), using the exact card files only. 22 card art prints, print-00 to print-21, 8 x 10 in matte poster (blueprint 282), each full card centered on a deep plum #1c0f2e mat so nothing is cropped. Proposed $10.99 each (base $8.25). Mystical drop, 8 pieces: scented soy candle 9oz amber jar with black lid, card back (blueprint 1943), proposed $14.99 (base $11.89). Wall tapestry 26 x 36, 18. The Moon (blueprint 241), proposed $20.99 (base $16.75). Matte hardcover journal, card back (blueprint 10664), proposed $11.99 (base $9.52). Zipper pouch, card back (blueprint 1179), proposed $8.99 (base $6.92). Holographic die-cut sticker, 17. The Star, 4, 5 and 6 in (blueprint 811), proposed $8.99 (base $6.46). White tee, card back, S to 2XL (blueprint 12), proposed $17.99 (base $13.85). White pullover hoodie, card back on the back, S to 2XL (blueprint 77), proposed $29.99 (base $23.86). Natural tote, 3. The Empress (blueprint 1313), proposed $12.99 (base $9.67). Prices follow base cost of the most expensive variant x 1.25, rounded up to .99, shipping excluded. All prices wait on Jessie. products.json is untouched: no prices and no checkout links until Jessie approves.
- 2026-12-27, Grok merch bot: printed deck. Printify cannot print tarot decks, it only has poker decks with one custom back, but products.json lists "fulfillment": "printify" for printed-deck. Recommend The Game Crafter Tarot Deck, print on demand, $0 upfront: 22 cards x $0.28 = $6.16 plus Tarot Tuck Box (40 cards) $5.85 = $12.01 base, proposed $15.99. Deck files are prepped at 900 x 1500 px (2.75 x 4.75 in, 300 DPI, 1/8 in bleed), 22 fronts plus back, whole card inside the trim, about 364 DPI.
- 2026-12-27, Grok merch bot: resolution. cards/00.webp to cards/21.webp and cards/back.webp are each 1000 x 1714 px. rosemary.webp is 720 x 1080 px. That is enough for the 8 x 10 prints (about 187 DPI), the deck (about 364 DPI), and the small items. Muse: print masters are needed for the 26 x 36 tapestry (about 51 DPI, soft up close) and for any larger print size such as 11 x 14 (about 122 DPI) or 12 x 18 (about 95 DPI). If masters arrive, I will swap them into the tapestry draft.
