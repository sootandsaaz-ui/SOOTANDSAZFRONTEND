/** @type {import('next').NextConfig} */
const BACKEND = (process.env.BACKEND_URL ?? "http://localhost:4000").replace(/\/$/, "");

/** Addresses people commonly type or that old links use → the real page. */
const ALIASES = {
  "/shop": "/products",
  "/collections": "/products",
  "/new": "/products?sort=new",
  "/clothing": "/products?collection=clothing",
  "/jewellery": "/products?collection=jewellery",
  "/jewelry": "/products?collection=jewellery",
  "/necklaces": "/products?category=Necklaces",
  "/bangles": "/products?category=Bangles",
  "/rings": "/products?category=Rings",
  "/earrings": "/products?category=Earrings",
  "/login": "/account/login",
  "/register": "/account/login?mode=register",
  "/signup": "/account/login?mode=register",
  "/account/register": "/account/login?mode=register",
  "/orders": "/account",
  "/account/orders": "/account",
  "/order": "/track-order",
  "/track": "/track-order",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/help": "/faq",
  "/shipping-policy": "/shipping",
  "/return-policy": "/returns",
  "/refund-policy": "/returns",
  "/privacy-policy": "/privacy",
  "/terms-and-conditions": "/terms",
};

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return Object.entries(ALIASES).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  async headers() {
    const keep = (value) => [{ key: "Cache-Control", value }];
    return [
      { source: "/fonts/:file*", headers: keep("public, max-age=31536000, immutable") },
      // Photos and videos that ship with the site: returning visitors don't download them again.
      { source: "/(images|videos)/:file*", headers: keep("public, max-age=86400, stale-while-revalidate=604800") },
    ];
  },
  // The shop has no API of its own: browser calls to /api/* (cart checkout, login, discount codes,
  // uploaded photos) are forwarded to the backend. Cookies pass through, so logins work as before.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND}/api/:path*` }];
  },
};

export default nextConfig;
