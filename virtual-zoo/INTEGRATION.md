# Integrating Virtual Zoo into outletmall.space

## Files
- `index.html` — the unit page (place at `units/virtual-zoo/index.html`)
- `door.jpg` — storefront image (place at `assets/virtual-zoo.jpg`)
- `art/` — exhibit illustrations (place the whole folder at `units/virtual-zoo/art/` or serve from assets)

## Add storefront to main index.html
Insert this block among the other storefronts (near Museum works well):

```html
<a class="storefront" href="/units/virtual-zoo/" data-unit="virtual-zoo">
  <img class="storefront__door" src="/assets/virtual-zoo.jpg" alt="Virtual Zoo" loading="lazy" decoding="async">
  <div class="storefront__text">
    <h2>Virtual Zoo</h2>
    <p>Quiet windows into ethical zoos and sanctuaries worldwide. Art, notes, and live links. No cages.</p>
  </div>
</a>
```

## Notes
- Fast-loading by design: static art + external links. No heavy embeds on the page.
- Art is original illustrations matching the mall’s dark earthy palette.
- Door features classic vintage ZOO signage.
- Links open the institutions’ own streams or official pages.
- Update the YouTube video IDs or Zoolife links if streams change.
- Matches mall.css tokens and the hallway card style.

Deploy via the existing Netlify/Vercel flow after pushing.
