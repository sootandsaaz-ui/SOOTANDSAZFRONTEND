import type { Metadata } from "next";
import Link from "next/link";
import { api } from "@/lib/api";
import { formatDay } from "@/lib/format";
import { SITE_URL } from "@/lib/seo";
import type { PostSummary } from "@/lib/types";

export const metadata: Metadata = {
  title: "Journal: stories from our Jodhpur workshop",
  description: "Block printing, new collections, styling ideas and the people behind Soot & Saaz, from our workshop in Jodhpur.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const { posts } = await api<{ posts: PostSummary[] }>("/api/blog", { cached: true }).catch(() => ({ posts: [] as PostSummary[] }));
  const [first, ...rest] = posts;

  return (
    <div className="container page-pad blog">
      <div className="blog-head">
        <p className="eyebrow">The Journal</p>
        <h1>
          Stories from <em>our workshop</em>
        </h1>
        <p className="muted">How our pieces are made, new collections, and ways to style them.</p>
      </div>

      {!first ? (
        <div className="empty">
          <h2>Our first stories are on their way</h2>
          <Link href="/products" className="btn">
            Shop the collection
          </Link>
        </div>
      ) : (
        <>
          <Link href={`/blog/${first.slug}`} className="blog-lead" data-reveal>
            <span className="blog-photo">{first.cover && <img src={first.cover} alt="" />}</span>
            <span className="blog-lead-copy">
              {first.publishedAt && <time dateTime={first.publishedAt}>{formatDay(first.publishedAt)}</time>}
              <h2>{first.title}</h2>
              {first.excerpt && <p>{first.excerpt}</p>}
              <span className="see-all">Read the story</span>
            </span>
          </Link>
          {rest.length > 0 && (
            <div className="blog-grid">
              {rest.map((p, i) => (
                <Link key={p._id} href={`/blog/${p.slug}`} className="blog-card" data-reveal="wipe" style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                  <span className="blog-photo">{p.cover && <img src={p.cover} alt="" loading="lazy" />}</span>
                  {p.publishedAt && <time dateTime={p.publishedAt}>{formatDay(p.publishedAt)}</time>}
                  <h2>{p.title}</h2>
                  {p.excerpt && <p>{p.excerpt}</p>}
                </Link>
              ))}
            </div>
          )}
        </>
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Blog", name: "Soot & Saaz Journal", url: `${SITE_URL}/blog` }),
        }}
      />
    </div>
  );
}
