"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";
import { motion } from "framer-motion";

const capabilities = [
  {
    index: "01",
    title: "AI Systems",
    desc: "Applied AI infrastructure for workflow automation, retrieval pipelines, and decision support inside production software.",
    deliverables: "Evaluation harnesses · Tool-use agents · Prompt & model routing",
  },
  {
    index: "02",
    title: "Data Platforms",
    desc: "Structured ingestion pipelines, observability layers, and analytical schemas built for predictable query performance.",
    deliverables: "Event pipelines · Relational modeling · Telemetry & alerting",
  },
  {
    index: "03",
    title: "Product Engineering",
    desc: "End-to-end web applications, internal operational tools, and APIs designed for long-term maintainability.",
    deliverables: "Full-stack TypeScript · Role-based access · Auditability",
  },
];

export default function SolutionsGrid() {
  const container = useRef<HTMLElement>(null);

  return (
    <section
      ref={container}
      id="what-we-do"
      className="bg-transparent py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="container mx-auto px-6 grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <SplitTextReveal
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-normal text-primary"
          >
            Engineering Capabilities
          </SplitTextReveal>
          <p className="text-base text-secondary leading-relaxed">
            Every system we ship is backed by explicit data contracts, automated verification, and weekly reliability reviews.
          </p>
          <div className="pt-2">
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-[var(--accent)] transition-colors"
            >
              Read full capabilities overview
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.title}
              initial={false}
              whileInView={{ clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="py-8 grid gap-4 sm:grid-cols-[3.5rem_1fr]"
            >
              <span className="font-mono-tech text-sm text-secondary pt-1">
                {cap.index}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-primary">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-secondary leading-relaxed">
                  {cap.desc}
                </p>
                <p className="mt-3 font-mono-tech text-xs text-secondary/80">
                  {cap.deliverables}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
