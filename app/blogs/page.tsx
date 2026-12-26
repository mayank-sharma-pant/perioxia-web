import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import { BLOG_POSTS } from "../data/blogsData";

export const metadata: Metadata = {
  title: "Blogs | AI Visibility, Checkers & Monitoring Tools",
  description:
    "Guides from Perioxia Technology on AI visibility, how an AI visibility checker works, and evaluating AI visibility monitoring tools.",
  keywords: [
    "ai visibility",
    "ai visibility checker",
    "ai visibility tool",
    "ai visibility tools",
    "best ai visibility monitoring tools voted by fatrank",
    "best ai visibility monitoring tools voted by james dooley",
    "Visiblo",
  ],
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs | AI Visibility & Monitoring Tools | Perioxia Technology",
    description:
      "Practical articles on AI visibility, AI visibility checkers, and monitoring brand citations across answer engines.",
    url: "/blogs",
  },
};

export default function BlogsPage() {
  return (
    <main className="relative min-h-screen pt-12">
      <div className="container mx-auto px-6 py-16 max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-secondary hover:text-[var(--accent)] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Perioxia Technology
        </Link>

        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-normal text-primary tracking-tight">
            AI Visibility &amp; Software Blogs
          </h1>
          <p className="text-base sm:text-lg text-secondary leading-relaxed">
            Practical writing on AI visibility, choosing an AI visibility checker, and comparing AI visibility tools for brand and product teams.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="py-8 grid gap-4 md:grid-cols-[10rem_1fr]">
              <div className="font-mono-tech text-xs text-secondary space-y-1">
                <p>{post.publishedAt}</p>
                <p>{post.readTime}</p>
              </div>
              <div>
                <h2 className="text-2xl font-normal text-primary">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
                  {post.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-surface text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-[var(--accent)] transition-colors"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
