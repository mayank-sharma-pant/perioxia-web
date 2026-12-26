import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "../../components/Footer";
import { BLOG_POSTS } from "../../data/blogsData";
import { SITE_URL } from "../../data/siteData";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blogs/${post.slug}`,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    keywords: post.tags.join(", "),
    url: `${SITE_URL}/blogs/${post.slug}`,
    author: {
      "@type": "Organization",
      name: "Perioxia Technology",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Perioxia Technology",
      url: SITE_URL,
    },
  };

  return (
    <main className="relative min-h-screen pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="container mx-auto px-6 py-16 max-w-3xl">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-[var(--accent)] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Blogs
        </Link>

        <header className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-secondary uppercase tracking-wider">
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-primary tracking-tight leading-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            {post.description}
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="p-0 space-y-4">
              <h2 className="text-2xl font-normal text-primary">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base text-secondary leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-lg surface-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-normal text-primary">
              Try Visiblo on your brand
            </h2>
            <p className="mt-1 text-sm text-secondary">
              Measure your AI visibility across 150+ search and answer surfaces.
            </p>
          </div>
          <a
            href="https://visiblo.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3b5bdb] transition-colors shrink-0"
          >
            Visit Visiblo
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </article>
      <Footer />
    </main>
  );
}
