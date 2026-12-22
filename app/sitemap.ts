import type { MetadataRoute } from "next";
import { api } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";
import type { Catalog, PostSummary, Product, SiteSettings } from "@/lib/types";

export const revalidate = 3600;

/** Every public page, product, category and blog post, for Google. Rebuilt at most once an hour. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => SITE_URL + path;
  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "daily", priority: 1 },
    { url: url("/products"), changeFrequency: "daily", priority: 0.9 },
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
    ...["/about", "/contact", "/faq", "/size-guide", "/shipping", "/returns", "/track-order", "/privacy", "/terms"].map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
  const [products, site, blog] = await Promise.all([
    api<{ products: Product[] }>("/api/products?sort=new", { cached: true }).catch(() => null),
    api<{ settings: SiteSettings; catalog: Catalog }>("/api/site", { cached: true }).catch(() => null),
    api<{ posts: PostSummary[] }>("/api/blog", { cached: true }).catch(() => null),
  ]);
  return [
    ...pages,
    ...(site?.catalog.collections ?? []).map((c) => ({ url: url(`/products?collection=${c.key}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...(site?.catalog.categories ?? []).map((c) => ({ url: url(`/products?category=${encodeURIComponent(c.name)}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...(products?.products ?? []).map((p) => ({ url: url(`/products/${p.slug}`), lastModified: p.createdAt, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...(blog?.posts ?? []).map((p) => ({ url: url(`/blog/${p.slug}`), lastModified: p.updatedAt ?? p.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
