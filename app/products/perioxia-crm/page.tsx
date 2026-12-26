import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Perioxia CRM: Modular CRM for Product-Led Teams",
  description:
    "Perioxia CRM delivers a structured 6-stage lifecycle pipeline, role-based access control, audit logging, and clean APIs for product-led teams.",
  alternates: {
    canonical: "/products/perioxia-crm",
  },
  openGraph: {
    title: "Perioxia CRM: Modular CRM Architecture | Perioxia Technology",
    description:
      "Structured customer relationship data models, lifecycle pipelines, and exportable reporting grids for modern teams.",
    url: "/products/perioxia-crm",
  },
};

const features = [
  "6-stage lifecycle pipeline with customizable workflow transitions",
  "Validated relational data models engineered for clean reporting",
  "Exportable reporting grids with pipeline health metrics",
  "Role-based access control and full audit logging",
  "Integration-ready APIs for internal tools and automation",
];

export default function PerioxiaCrmPage() {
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

        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-tight">
            Perioxia CRM: Modular Pipeline Architecture
          </h1>
          <p className="text-lg text-secondary leading-relaxed max-w-3xl">
            Perioxia CRM is built from the ground up for product-led teams that
            need reliable, structured customer data foundations, transparent
            lifecycle stages, and seamless internal tool integrations.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://crm.perioxia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]/90 transition-colors"
            >
              Visit Perioxia CRM
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-primary hover:border-[var(--accent)] transition-colors"
            >
              Schedule Walkthrough
            </Link>
          </div>
        </div>

        <section className="mt-16 rounded-3xl glass-panel p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-primary mb-6">
            Architecture Highlights
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-secondary leading-relaxed"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Footer />
    </main>
  );
}
