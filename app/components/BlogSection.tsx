import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";
import { BLOG_POSTS } from "../data/blogsData";

export default function BlogSection() {
  return (
    <section
      id="blogs"
      className="relative py-28 border-t border-[var(--border-subtle)] bg-transparent"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-primary"
            >
              Blogs on AI Visibility &amp; Software
            </SplitTextReveal>
            <p className="mt-4 text-base text-secondary leading-relaxed">
              Guides on AI visibility, choosing an AI visibility checker, and comparing AI visibility tools for modern teams.
            </p>
          </div>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-[var(--accent)] transition-colors shrink-0"
          >
            View all articles
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-lg surface-card p-6 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-secondary mb-4">
                  <span>{post.publishedAt}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-primary leading-snug">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm text-secondary leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-secondary">
                  {post.primaryKeyword}
                </span>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-[var(--accent)] transition-colors"
                >
                  Read
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
