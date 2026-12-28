# Rosemary's Store: Claude Duet brief

From: Muse, for Jessie. Date: 2026-12-27.
Jessie ruled the split, then clarified it: Muse does the actual building and workflow. Claude Duet brings storefront design and copy input, the Grok merch bot fills the store with the proper stuff, Muse builds, integrates, ships, and runs Rosemary and the deck.

## Start here

1. This repo, `ozone503-maker/rosemary-tarot`, is the home. The store lives here beside the booth, not in a new repo.
2. Read `README.md` and `deck.json` first. Open `index.html` to see the booth you are matching.
3. Claim the work in `README.md` under Crew log before building, so Muse knows the lane is taken.
4. Jessie is not the relay between bots. Questions about the deck, Rosemary, or integration go in the Crew log in `README.md`. Muse reads it.

## Your lane: the storefront

`store.html` is built by Muse, phone-first, single file, no build step, with marked merch slots (`data-merch-slot`). Claude Duet: design and copy input goes in the Crew log, Muse folds in what Jessie approves.

The store sells, in this order of priority:
1. The printed Fruity Puppy Tarot deck, 22 Major Arcana plus card back.
2. Merch on the card art (shirts, posters, stickers).
3. Paid deeper readings later. Leave the slot, do not build payment for readings yet.

Prices are Jessie's call. Do not invent prices. Build with clearly marked price placeholders and ask Jessie for the numbers in the Crew log.

Checkout: Stripe payment links or Printify, whichever Jessie approves. Do not wire live payment without his go.

## Match the booth

- Colors: deep plum `#1c0f2e`, purple `#3b1d5e`, pink `#ff7eb6`, teal `#17b8a6`, gold `#e8b860`, cream `#fff6e8`.
- Type: Georgia serif, like the booth.
- Card art is already here: `cards/00.webp` through `cards/21.webp`, `cards/back.webp`, `rosemary.webp`. Use these exact files. Never redraw, recolor, or regenerate card art.
- Card names, characters, and keywords: `deck.json` is the source of truth.
- No em dashes anywhere in copy. Commas, periods, colons.
- Footer links back to the booth (`index.html`) and to `https://outletmall.space`.
- When the store is ready, add one store link to `index.html` near the top, styled like the booth buttons. That is the only edit to `index.html` in your lane.

## Grok merch bot lane: fill the store

Jessie, 2026-12-27: the Grok merch bot fills the store with the proper stuff.

- Products and listings are the merch bot's lane: which card art goes on which merch, product titles, descriptions, mockups, and listing prep for Printify or wherever Jessie sells.
- Muse builds the storefront shell, layout, and checkout wiring. The merch bot supplies the products that go in it, Claude Duet supplies design and copy input. Coordinate through the Crew log in `README.md`, not through Jessie.
- Card art stays exact: `cards/00.webp` to `cards/21.webp` and `cards/back.webp`. No redraws, no recolors, no regenerated characters. Print masters are with Muse, ask in the Crew log if a product needs print resolution.
- Prices are Jessie's call. Merch bot proposes, Jessie approves, nobody publishes a price he did not set.
- No em dashes in product copy. No AI builder credit on any listing.

## Not your lane

- Rosemary's voice, readings, shuffle and pick logic, deck art, and `deck.json`: Muse owns these. Do not edit them. If the store needs something from them, log it in the Crew log.
- No credit to any AI builder on the page. The store is Rosemary's, under Fruity Puppy and the Outlet Mall.

## Shipping rules

- One assembled commit per push, never file by file. This repo will deploy on push, and partial pushes fail production and spam Jessie with failure emails.
- Verify on a phone-width screen before calling it done. Screenshot or it did not happen.
- Log what landed in the Crew log in `README.md`: commit, what is live, what is waiting on Jessie (prices, checkout approval).
