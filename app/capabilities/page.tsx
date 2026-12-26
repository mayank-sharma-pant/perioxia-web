import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cpu, Database, Boxes } from "lucide-react";
import Footer from "../components/Footer";
import { OFFICE_LOCATIONS } from "../data/siteData";

export const metadata: Metadata = {
  title: "Capabilities: AI Systems, Data Platforms & Engineering",
  description:
    "Explore Perioxia Technology's AI automation systems, scalable data platforms, and custom software engineering services across India.",
  alternates: {
    canonical: "/capabilities",
  },
  openGraph: {
    title: "Engineering Capabilities | Perioxia Technology",
    description:
      "Applied AI infrastructure, reliable data pipelines, and custom product engineering delivered from New Delhi, Gurugram, and Noida.",
    url: "/capabilities",
  },
};

const capabilities = [
  {
    title: "AI Systems & Automation",
    desc: "Applied AI infrastructure for workflow automation, decision support, and intelligent software product experiences.",
    icon: Cpu,
  },
  {
    title: "Data Platforms & Observability",
    desc: "Reliable data pipelines, observability layers, and scalable analytics foundations engineered for high-throughput workloads.",
    icon: Database,
  },
  {
    title: "Custom Product Engineering & R&D",
    desc: "Quarterly architecture mapping, monthly integration audits, and weekly reliability reviews for long-term software stability.",
    icon: Boxes,
  },
];

export default function CapabilitiesPage() {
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
            AI Systems, Data Platforms &amp; Product Engineering
          </h1>
          <p className="text-lg text-secondary leading-relaxed max-w-3xl">
            Perioxia Technology partners with enterprises and product-led
            teams to design, build, and scale reliable AI-first software
            infrastructure.
          </p>
        </div>

        <section className="mt-14 grid gap-6 md:grid-cols-3">
          {capabilities.map((cap) => (
            <div key={cap.title} className="rounded-3xl glass-panel p-7">
              <div
                aria-hidden="true"
                className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]"
              >
                <cap.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h2 className="text-xl font-semibold text-primary">
                {cap.title}
              </h2>
              <p className="mt-3 text-sm text-secondary leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-14 rounded-3xl glass-panel p-8">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            Regional Engineering Presence
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {OFFICE_LOCATIONS.map((office) => (
              <div key={office.id} className="rounded-2xl border border-white/10 p-5">
                <h3 className="text-sm font-semibold text-primary">
                  {office.label}
                </h3>
                <p className="mt-2 text-xs text-secondary leading-relaxed">
                  {office.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]/90 transition-colors"
            >
              Start a Conversation
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
