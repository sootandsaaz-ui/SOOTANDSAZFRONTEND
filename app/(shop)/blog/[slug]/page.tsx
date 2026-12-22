import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Collage from "@/components/shop/Collage";
import { apiOrNull } from "@/lib/api";
import { formatDay } from "@/lib/format";
import { jsonLd, SITE_URL, snippet } from "@/lib/seo";
import type { Post, PostSummary } from "@/lib/types";

type P = Promise<{ slug: string }>;
const load = (slug: string) => apiOrNull<{ post: Post; more: PostSummary[] }>(`/api/blog/${encodeURIComponent(slug)}`, { cached: true });
const summary = (p: Post) => p.excerpt || snippet(p.sections.map((s) => s.text).join(" "));
const abs = (u: string) => (u.startsWith("/") ? SITE_URL + u : u);

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = (await load((await params).slug))?.post;
  if (!p) return { title: "Journal" };
  return {
    title: p.title,
    description: snippet(summary(p)),
    keywords: p.keywords,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: snippet(summary(p)), images: p.cover ? [p.cover] : undefined, publishedTime: p.publishedAt, modifiedTime: p.updatedAt },
  };
}

export default async function BlogPostPage({ params }: { params: P }) {
  const data = await load((await params).slug);
  if (!data) notFound();
  const { post: p, more } = data;
  const photos = p.sections.flatMap((s) => s.images);

  return (
    <article className="container page-pad post">
      <nav className="crumbs">
        <Link href="/">Home</Link> / <Link href="/blog">Journal</Link>
      </nav>
      <header className="post-head">
        {p.publishedAt && <time dateTime={p.publishedAt}>{formatDay(p.publishedAt)}</time>}
        <h1>{p.title}</h1>
        {p.excerpt && <p className="post-lead">{p.excerpt}</p>}
      </header>

      {p.sections.map((s, i) => (
        <section key={i} className={`post-part${s.images.length === 1 && s.text ? (i % 2 ? " is-flip" : "") + " is-side" : ""}`} data-reveal>
          <Collage images={s.images} alt={s.heading || p.title} />
          {(s.heading || s.text) && (
            <div className="post-text">
              {s.heading && <h2>{s.heading}</h2>}
              {s.text
                .split(/\n\s*\n/)
                .filter((t) => t.trim())
                .map((t, j) => (
                  <p key={j}>{t.trim()}</p>
                ))}
            </div>
          )}
        </section>
      ))}

      <div className="post-cta" data-reveal>
        <p>Like what you see?</p>
        <Link href="/products" className="btn btn-lg">
          Shop the collection
        </Link>
      </div>

      {more.length > 0 && (
        <section className="section">
          <h2 className="section-title">More stories</h2>
          <div className="blog-grid">
            {more.map((m) => (
              <Link key={m._id} href={`/blog/${m.slug}`} className="blog-card">
                <span className="blog-photo">{m.cover && <img src={m.cover} alt="" loading="lazy" />}</span>
                <h3>{m.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: snippet(summary(p)),
          image: [p.cover, ...photos].filter(Boolean).slice(0, 5).map(abs),
          datePublished: p.publishedAt,
          dateModified: p.updatedAt ?? p.publishedAt,
          keywords: p.keywords.join(", "),
          author: { "@type": "Organization", name: "Soot & Saaz" },
          publisher: { "@type": "Organization", name: "Soot & Saaz", logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } },
          mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
        })}
      />
    </article>
  );
}
