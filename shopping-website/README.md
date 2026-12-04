# Morrow — Shopping website

A beginner-friendly React storefront built with Vite. It includes a responsive product grid, name search, and a shopping bag with quantity controls, remove buttons, and a live subtotal.

## Run it locally

From this folder, install the dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To check the project:

```sh
npm run lint
npm run build
npm test
```

`npm run test:watch` keeps Vitest running while you edit the code.

## What the tests check

The tests are in `src/App.test.jsx` and use Vitest with React Testing Library:

1. **Product display** — confirms all eight sample products, a product name, and a price appear.
2. **Product search** — types a mixed-case name and confirms only the matching product remains.
3. **Add to bag** — adds a product and confirms it appears in the bag and updates the item count.
4. **Remove from bag** — removes a product and confirms the empty-bag message and count return.
5. **Subtotal** — adds two sneakers and one mug, then confirms their combined subtotal is correct.

## Project files

- `src/App.test.jsx` — Unit tests for product display, search, bag actions, and subtotal calculation.
- `src/App.jsx` — Main page and the state for product search and shopping bag actions.
- `src/App.css` — Storefront layout, hero section, header, footer, and responsive styles.
- `src/index.css` — Global colors, typography, and accessible focus styles.
- `src/data/products.js` — The sample product catalog, including names, prices, and image links.
- `src/components/Header.jsx` — Brand navigation, product search, and shopping bag count.
- `src/components/ProductCard.jsx` — Reusable product card and add-to-bag button.
- `src/components/ProductCard.css` — Product card styling and mobile behavior.
- `src/components/Cart.jsx` — Shopping bag items, quantity controls, remove action, and subtotal.
- `src/components/Cart.css` — Shopping bag styles.
- `src/main.jsx` — React entry point that mounts the app.
- `index.html` — Page title and basic browser metadata.

Product photos are loaded from Unsplash, so an internet connection is needed to display them.
