export const STORE_NAME = "Soot & Saaz";
export const INSTAGRAM_URL = "https://www.instagram.com/sootandsaaz/";
export const INSTAGRAM_HANDLE = "@sootandsaaz";

/**
 * WhatsApp, for questions only (orders are placed and paid on the website).
 * ⚠ PLACEHOLDER: replace with the store's real number: country code + number, digits only
 * (e.g. "919876543210" for +91 98765 43210). Until then, WhatsApp buttons open a chat with nobody.
 */
export const WHATSAPP_NUMBER = "910000000000";
/** Optional: the number as shown on the site, e.g. "+91 98765 43210". Leave empty to show "Chat with us". */
export const WHATSAPP_DISPLAY = "";
/** A wa.me link that opens WhatsApp with `text` already typed in. */
export const waLink = (text = "Hi Soot & Saaz! I'd like to know more.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/**
 * ⚠ CHECK THESE: the numbers quoted on the Shipping, Returns, FAQ and Terms pages.
 * They are starting values, not something the store has confirmed, so set them to what you really offer.
 */
export const POLICY = {
  /** Working days to pack and hand over to the courier. */
  dispatch: "2–4",
  /** Working days in transit after dispatch. */
  delivery: "4–8",
  /** Days after delivery in which a return or exchange can be requested. */
  returnDays: 7,
  /** Hours after delivery in which a damaged or wrong item should be reported. */
  damageHours: 48,
  /** Working days for a refund to reach the customer once approved. */
  refund: "5–7",
};

/**
 * Jewellery categories shown on the shop even before any are added in the admin,
 * so necklaces, bangles, rings and earrings always have a home (empty ones invite a question on WhatsApp).
 */
export const JEWELLERY_FALLBACK = {
  key: "jewellery" as const,
  label: "Jewellery",
  blurb: "Necklaces, bangles, rings & jhumkas",
  image: "/images/collection-jewellery.jpg",
  categories: [
    { name: "Necklaces", collection: "jewellery" as const, image: "/images/cat-necklaces.jpg" },
    { name: "Bangles", collection: "jewellery" as const, image: "/images/cat-bangles.jpg" },
    { name: "Rings", collection: "jewellery" as const, image: "/images/cat-rings.jpg" },
    { name: "Earrings", collection: "jewellery" as const, image: "/images/cat-earrings.jpg" },
  ],
};

/**
 * The store's two collections and the product categories in each.
 * A product's `category` should be one of these names; the admin form suggests them.
 */
export const COLLECTIONS = {
  clothing: {
    label: "Clothing",
    blurb: "Kurtis, co-ords, festive sets & tops",
    image: "/images/collection-clothing.jpg",
    categories: ["Tops", "Sarees", "Kurtas", "Dupattas", "Fabrics"],
  },
  jewellery: {
    label: "Jewellery",
    blurb: "Jhumkas, necklaces & bangles",
    image: "/images/collection-jewellery.jpg",
    categories: ["Earrings", "Necklaces", "Bangles", "Rings"],
  },
  accessories: {
    label: "Accessories",
    blurb: "Bandanas, scarves & bags",
    image: "/images/products/patchwork-kantha-top-3.jpg",
    categories: [],
  },
} as const;
export type CollectionKey = keyof typeof COLLECTIONS;
export const ALL_CATEGORIES: string[] = Object.values(COLLECTIONS).flatMap((c) => [...c.categories]);

/** Cover images for category tiles (files live in public/images). */
export const CATEGORY_IMAGES: Record<string, string> = {
  Tops: "/images/cat-tops.jpg",
  Sarees: "/images/cat-sarees.jpg",
  Kurtas: "/images/cat-kurtas.jpg",
  Dupattas: "/images/cat-dupattas.jpg",
  Fabrics: "/images/cat-fabrics.jpg",
  Earrings: "/images/cat-earrings.jpg",
  Necklaces: "/images/cat-necklaces.jpg",
  Bangles: "/images/cat-bangles.jpg",
  Rings: "/images/cat-rings.jpg",
};

/** Free shipping at or above this subtotal (₹), else a flat fee. */
export const FREE_SHIPPING_ABOVE = 1999;
export const SHIPPING_FEE = 99;
export const MAX_QTY_PER_LINE = 10;

export const ORDER_STATUSES = ["pending", "paid", "processing", "shipped", "delivered", "cancelled", "failed"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

/** Where an admin may move an order from each status. "paid" is only ever set by a verified Razorpay payment. */
export const NEXT_STATUS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["cancelled"],
  failed: ["cancelled"],
  paid: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

/** Orders that have been paid for (count toward revenue). */
export const PAID_STATUSES: OrderStatus[] = ["paid", "processing", "shipped", "delivered"];
