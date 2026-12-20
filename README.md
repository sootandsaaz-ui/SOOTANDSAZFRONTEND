# Soot & Saaz: shop

The customer-facing shop for Soot & Saaz (clothing and jewellery). Next.js 15, React 19, TypeScript.

It has no database or secrets of its own: products, accounts, orders and payments come from a separate backend API, and calls to `/api/*` are forwarded there.

## Run it

```bash
npm install
cp .env.example .env.local   # set BACKEND_URL to where the backend runs
npm run dev                  # http://localhost:3000
```

The backend must be running, or pages that show products won't load.

## Put it online

Set `BACKEND_URL` to the backend's public address, then `npm run build` and `npm start`. On the backend, set `SHOP_URL` to this site's address so links in order emails work.

## Where things are

- `app/(shop)/`: the pages
- `components/shop/`: header, product cards, checkout form and so on
- `app/globals.css`: all styling
- `lib/constants.ts`: WhatsApp number, delivery and return times (check these before going live)
