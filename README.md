# IDENTITY — premium youth fashion store

React + TypeScript + Tailwind + Framer Motion + Supabase. Three collections (Oversize, Old Money, Streetwear), an interactive showroom, complete-the-look, and a cash-on-delivery checkout for Algeria.

## Run it

```bash
npm install
cp .env.example .env     # optional — without it the store runs in demo mode
npm run dev
```

**Demo mode** (no Supabase keys): the full storefront, showroom, cart and checkout work with the built-in 30-piece catalogue; orders are saved only in the browser.

## Go live (real orders)

1. Create a project at supabase.com.
2. SQL Editor → paste and run `supabase/schema.sql` (tables, row-level security, the `place_order` function, the `product-images` storage bucket).
3. Authentication → Users → add your admin email + password, then run:
   `insert into admins (user_id) select id from auth.users where email = 'you@example.com';`
4. Put the project URL and anon key in `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
5. Open `/admin`, sign in, go to **Products → Import demo products** (or add your own), and upload real photos.
6. `npm run build` and deploy `dist/` (Vercel / Netlify / Cloudflare Pages). Add an SPA rewrite of `/*` → `/index.html`.

## How orders stay safe
Customers can't write to the database directly. Checkout calls the `place_order` function, which re-prices every line from the `products` table, checks and decrements stock atomically, and calculates delivery (600 DA, free from 15 000 DA — change both in `schema.sql` and `src/lib/format.ts`). Cancelling/returning an order in the admin puts stock back.

## Admin (`/admin`)
Orders (status workflow: new → confirmed → shipped → delivered / cancelled / returned) · Products (add, edit, price, stock per size, photo upload, flags) · Collections (title, text, hero image).

## Photography
Until you upload photos, products render as vector garment illustrations and the models are stylised mannequins, so the showroom works with zero assets. Uploaded photos (1st = front, 2nd = back, then extras) replace the illustrations on cards, product pages, bag and checkout. For photographic try-on in the showroom you would need transparent cut-out images per item; the layering code is in `src/components/ModelFigure.tsx`.

## Structure
`src/pages` (Home, Shop/Collections, Showroom, Product, Checkout, Admin) · `src/components` (Garment, ModelFigure, CompleteLook, Layout…) · `src/store` (cart with localStorage, catalogue) · `src/lib` (Supabase client, formatting, Algerian phone/wilaya helpers) · `supabase/schema.sql`.

Shoes use sizes 40–45; caps, bags and belts are one size; apparel uses XS–XXL.
