/** Shapes of the data the backend API returns to the shop. */
import type { CollectionKey } from "./constants";

export interface CatalogCategory {
  name: string;
  collection: CollectionKey;
  image: string;
}

export interface CatalogCollection {
  key: CollectionKey;
  label: string;
  blurb: string;
  image: string;
  categories: CatalogCategory[];
}

export interface Catalog {
  collections: CatalogCollection[];
  categories: CatalogCategory[];
}

export interface Reel {
  title: string;
  caption: string;
  video: string;
  poster: string;
  href: string;
  cta: string;
}

export interface Banner {
  image: string;
  mobileImage: string;
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
}

export interface SiteSettings {
  ticker: string[];
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    lead: string;
    videoDesktop: string;
    videoMobile: string;
    posterDesktop: string;
    posterMobile: string;
  };
  reels: Reel[];
  banners: Banner[];
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  mrp?: number | null;
  category: string;
  images: string[];
  sizes: string[];
  stock: number;
  featured: boolean;
  active: boolean;
  createdAt?: string;
}

export interface OrderItem {
  name: string;
  price: number;
  size?: string;
  qty: number;
  image?: string;
}

export interface Order {
  confirmation?: { email?: string; whatsapp?: string; at?: string };
  _id: string;
  orderNumber: string;
  accessKey?: string;
  items: OrderItem[];
  customer: { name: string; email?: string; phone?: string; address?: string; city?: string; state?: string; pincode?: string };
  subtotal: number;
  discount?: number;
  couponCode?: string;
  shipping: number;
  total: number;
  status: string;
  createdAt: string;
}

export interface PostSection {
  heading: string;
  text: string;
  images: string[];
}

export interface PostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover: string;
  publishedAt?: string;
  updatedAt?: string;
}

export interface Post extends PostSummary {
  sections: PostSection[];
  keywords: string[];
}
