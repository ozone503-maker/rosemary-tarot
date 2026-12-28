# Outlet Mall store standard

Built from the stores that already work best: Peter's Rocks, Thorny Toad Toner Warehouse, Wet Pets, Bad Habitats + Good Habits, Fruity Puppy Skincare and Rosemary Tarot. Every door in outletmall.space should have all ten of these.

1. **Door art:** a real storefront picture on the hallway card, 3:4 portrait (900 x 1200 JPG). Not a drawn SVG door, not just a logo.
2. **Room art:** a hero picture or short loop at the top, plus at least 4 room shots (counter, shelves, detail, wide). No "Art goes here", "art to come" or "photo to come" anywhere a shopper can see.
3. **Spokesperson:** one named crew character who runs the store, with a portrait in the store's own setting (3:4, 1200 x 1600 WebP) and a one-line greeting in their voice. Peter at his table and Dru at the comic counter are the model.
4. **Welcome video:** 9:16 vertical, 10 to 15 seconds, the spokesperson greeting visitors at the counter, with sound and a poster frame. Peter's hello clip and the Thorny Toad auntie clip are the model.
5. **20 items or more on the shelf:** each with a name and a price. Venues that sell nothing (Arcade, Museum, Theater and so on) get a 20-item gift shelf.
6. **A picture for every item:** Printify mockups from the merch bot, or real product photos. No text-only cards.
7. **A real buy path:** every Buy button goes to a working Stripe link or the brand's real store, in a new tab. Items still waiting show a clean "Opening soon" badge.
8. **Mall nav:** the cream mall bar with Back to hallway, working Previous and Next, and the merch or next-door link where one exists.
9. **Shopper copy only:** in the brand's own voice. No notes to the crew on the page ("Merch Bot is stocking", "final word is Jessie's", "Art goes here").
10. **Lean files:** JPG or WebP stills under about 400 KB, videos under about 4 MB, every file in the store's own assets folder.

## Where things go

- Mall stores: `outlet-mall/units/<store>/assets/`. Door pictures: `outlet-mall/assets/doors/<store>.jpg`, then point the store's `image` in `data/stores.json` at it.
- Rosemary, Future Ancients, The Singularity Shops: that repo's `art/` folder.
- Portrait file name: `spokesperson.webp`. Video: `welcome.mp4` plus `welcome-poster.jpg`.
