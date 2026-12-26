import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Visiblo: AI Visibility Analytics Platform",
  description:
    "Track how your brand appears across 150+ AI search engines, recommendation models, and generative answers with Visiblo by Perioxia Technology.",
  alternates: {
    canonical: "/products/visiblo",
  },
  openGraph: {
    title: "Visiblo: AI Visibility Analytics | Perioxia Technology",
    description:
      "Measure, benchmark, and grow your brand visibility across AI-powered search surfaces and recommendation engines.",
    url: "/products/visiblo",
  },
};

const features = [
  "Real-time brand tracking across 150+ AI-powered search surfaces",
  "Coverage scoring with competitive benchmarking",
  "Historical visibility delta tracking across model updates",
  "Actionable signal reports with prioritized optimization steps",
  "Team-level dashboards, alerts, and REST API integration",
];

export default function VisibloPage() {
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
            Visiblo: AI Visibility Analytics
          </h1>
          <p className="text-lg text-secondary leading-relaxed max-w-3xl">
            Visiblo is an analytics platform built by Perioxia Technology for
            AI-first brands. It measures how your brand is surfaced, cited, and
            recommended across AI search engines, chatbots, and generative
            knowledge panels.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://visiblo.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]/90 transition-colors"
            >
              Visit Visiblo
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-primary hover:border-[var(--accent)] transition-colors"
            >
              Request Enterprise Demo
            </Link>
          </div>
        </div>

        <section className="mt-16 rounded-3xl glass-panel p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-primary mb-6">
            Core Capabilities
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-secondary leading-relaxed"
              >
                <CheckCircle2
                  className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5"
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
