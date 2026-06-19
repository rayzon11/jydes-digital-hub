## Jydes Digital — Premium Electronics eCommerce

A full frontend-first build on TanStack Start (React + TS + Tailwind v4 + shadcn), mock data only, responsive desktop/tablet/mobile, plus a dedicated "Mobile App" showcase page rendering the 7 app screens inside iPhone mockups. AI-generated product imagery via the agent's `generate_image` tool, saved into `src/assets/`.

### Brand & Design System

- Palette tokens in `src/styles.css` (`@theme inline` + `:root`, oklch):
  - `--background` #FFFFFF, `--muted` #F8FAFC, `--foreground`/`--primary` #0A1F44 (Dark Navy), `--accent` #2563EB (Electric Blue), gradient `--gradient-hero` (navy → electric-blue glow), `--shadow-elevated`, `--shadow-glow`.
- Fonts via `@fontsource`: Space Grotesk (display/headings) + Inter (body). Installed with `bun add`, imported in `src/router.tsx` or root entry; family names registered in `@theme`.
- Motion: tasteful — fade-in on scroll, hover-scale on product cards, image zoom on PDP, animated count-down for flash deals. Implemented with Tailwind utilities + tw-animate-css (already in stack).
- Strictly semantic tokens — no hardcoded `text-white` / `bg-black` in components.

### Routes (TanStack file-based)

```
src/routes/
  __root.tsx              site shell: top utility bar, main header, primary nav, footer
  index.tsx               Home
  laptops.tsx             Listing (category)
  smartphones.tsx         Listing
  tablets.tsx             Listing
  gaming.tsx              Listing
  accessories.tsx         Listing
  deals.tsx               Flash deals grid + countdowns
  brands.tsx              Brand directory
  brands.$brand.tsx       Per-brand listing
  contact.tsx             Contact + WhatsApp CTA
  product.$slug.tsx       Product detail page
  cart.tsx                Cart
  checkout.tsx            Multi-step checkout (mock)
  account.tsx             Account dashboard (mock signed-in)
  wishlist.tsx            Wishlist
  compare.tsx             Product comparison
  search.tsx              AI-style search results (mock)
  mobile-app.tsx          Mobile app showcase (7 screens in iPhone frames)
```

Each route defines its own `head()` (title, description, og:title/description). `errorComponent` and `notFoundComponent` on every route with data, plus root 404.

### Shared Layout (in `__root.tsx`)

- Top utility bar: Free delivery announcement (left), WhatsApp support link, Account, Wishlist, Cart count (right).
- Main header: Logo (custom SVG wordmark "Jydes Digital" with electric-blue dot), big search bar with categories prefix dropdown, account & cart icons.
- Sticky primary nav: Home, Laptops, Smartphones, Tablets, Gaming, Accessories, Deals, Brands, Contact.
- Footer: brand blurb, link columns (Shop, Support, Company, Legal), payment icons, social, newsletter.
- Mobile: drawer nav (shadcn `Sheet`), collapsed search icon, bottom utility row.

### Home (`index.tsx`)

1. **Hero** — split layout. Left: kicker "New Arrivals 2026", H1 "Powerful Technology. Endless Possibilities." (Space Grotesk, tight tracking), description, two CTAs ("Shop Now" primary navy, "Explore Deals" ghost). Right: AI-generated hero render — premium laptop + smartphone with electric-blue neon rim light on dark navy gradient (`generate_image`, premium quality).
2. **Trust strip** — 4 icon cards: Free Delivery, 1-Year Warranty, Secure Payments, Easy Returns.
3. **Shop by Category** — 8 large cards (Laptops, Smartphones, Tablets, Gaming Consoles, Headphones, Smart Watches, Accessories, Networking) — each a product-style render generated once.
4. **Featured Products** — tabbed grid (Laptops / Mobiles) with the 8 named SKUs. Card: image, name, price, strike-through MRP + discount badge, star rating, wishlist heart, Add-to-Cart, Quick View (opens shadcn `Dialog`).
5. **Flash Deals strip** — countdown timer + 4 deal cards.
6. **Best Sellers slider** — horizontal scroll (Embla via shadcn `Carousel`): image, name, price, rating.
7. **Brand strip** — 10 monochrome brand wordmarks (rendered as styled text, no external logos to avoid trademark issues): Apple, Samsung, Dell, HP, Lenovo, Asus, Acer, Xiaomi, Logitech, JBL.
8. **Recently Viewed** (localStorage-backed) + **Recommended for you** rails.
9. **Newsletter CTA** band.

### Listing Pages

- Left sidebar filters (shadcn `Accordion` + `Slider` + `Checkbox`): Price range, Brand, Processor, RAM, Storage, OS. Mobile: filter button opens `Sheet`.
- Right: sort dropdown, results count, responsive grid (1/2/3/4 cols), pagination.
- All filtering driven by URL search params (TanStack Router `validateSearch`), works against the mock catalog.

### Product Detail (`product.$slug.tsx`)

- Gallery: main image with hover/zoom lens, thumbnails column.
- Title, rating, price, stock badge.
- Variants (color swatches, storage chips).
- Quantity stepper, "Add to Cart" + "Buy Now" buttons, wishlist, compare.
- Tabs: Overview, Specifications (table), Reviews (mock with star bars), Shipping.
- Related products rail.

### Cart, Checkout, Account, Wishlist, Compare

- Cart: line items, qty editor, summary card with subtotal/shipping/total, promo code field, checkout CTA.
- Checkout: 3-step stepper (Shipping → Payment → Review). Mock confirmation screen.
- Account: dashboard tabs — Profile, Orders (with order tracking timeline), Addresses, Wishlist.
- Compare: side-by-side spec table for 2–4 products.

### Mobile App Showcase (`mobile-app.tsx`)

Single scrolling page presenting all 7 mobile screens inside iPhone 15-Pro-style device frames (CSS-built, no images), arranged in a staggered marquee:

1. Home  2. Categories  3. Product Listing  4. Product Detail  5. Cart  6. Checkout  7. Account.

Each screen is a real React component rendered at 390×844, reused as the actual mobile breakpoint for the corresponding desktop route. So the responsive site already gives the iOS-style mobile experience; the showcase page just frames them.

### Special Features (mock-level)

- **AI Product Search**: search bar in header → `/search?q=` route renders "AI-curated" results section + traditional results. (No backend call; deterministic match against mock catalog with a faux "AI summary" card.)
- **Wishlist** & **Recently Viewed**: persisted in localStorage via small Zustand store.
- **Cart**: Zustand store, persisted.
- **Product Comparison**: select up to 4 from listing → `/compare`.
- **Order Tracking**: visual stepper on account orders page.
- **Flash Deals**: live countdown.
- **Live Chat**: floating button bottom-right opening a mock chat panel.
- **WhatsApp Integration**: floating WhatsApp button + header link, deep-link `https://wa.me/<placeholder>`.

### Imagery

Generated with the agent `generate_image` tool, saved under `src/assets/products/`. Approx 25 renders: hero composite, 8 category tiles, 8 featured products (MacBook Air M4, Dell XPS 15, HP Pavilion, Lenovo ThinkPad, iPhone 16 Pro Max, Galaxy S26 Ultra, Xiaomi 16 Pro, Google Pixel), plus best-seller and deals images. Prompts emphasize: studio lighting, dark gradient background, electric-blue rim light, 3/4 angle, no visible brand logos (generic premium device renders to stay trademark-safe — names appear only as text labels in the UI).

### Mock Data

`src/data/catalog.ts` — typed Product[] with id, slug, name, brand, category, price, mrp, discount, rating, reviewCount, image, gallery[], variants, specs, stock, isFeatured, isBestSeller, isDeal, dealEndsAt. ~40 SKUs covering all categories.

### Stores

`src/stores/` — `cart.ts`, `wishlist.ts`, `compare.ts`, `recentlyViewed.ts` (Zustand + persist).

### Components

`src/components/` — `Header.tsx`, `TopBar.tsx`, `PrimaryNav.tsx`, `MobileNav.tsx`, `Footer.tsx`, `ProductCard.tsx`, `ProductGallery.tsx`, `CategoryCard.tsx`, `TrustStrip.tsx`, `FlashDealCountdown.tsx`, `BrandStrip.tsx`, `FilterSidebar.tsx`, `QuickViewDialog.tsx`, `RatingStars.tsx`, `PriceTag.tsx`, `WhatsAppFAB.tsx`, `LiveChatFAB.tsx`, `PhoneFrame.tsx`, `Logo.tsx`. All composed from shadcn primitives.

### Build Order

1. Tokens, fonts, shell layout (Header/TopBar/Nav/Footer/Logo) + home placeholder.
2. Mock catalog + Zustand stores.
3. Generate all imagery in parallel.
4. Home page sections.
5. Listing + filter pipeline.
6. Product detail.
7. Cart → Checkout → Account → Wishlist → Compare → Search.
8. Mobile-app showcase page + `PhoneFrame`.
9. FABs (WhatsApp, Live Chat), Flash Deals, Recently Viewed.
10. Polish pass: animations, hover states, responsive QA, head() metadata per route.

### Out of Scope (this iteration)

- Real backend/auth/payments (Lovable Cloud) — explicitly deferred per your choice.
- Real brand logos (trademark) — using styled wordmarks; swap for real SVGs later if desired.
- Admin/product-management UI.

After approval I'll execute the build, generating imagery in parallel batches and wiring everything end-to-end.
