"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        clipPath: "inset(0 0 100% 0)",
        y: 14,
        duration: 0.6,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "clipPath,transform",
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={container}
      className="relative pt-16 pb-24 border-b border-[var(--border-subtle)] min-h-[82vh] flex items-center"
    >
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        {/* Left Side: Editorial Display Headline */}
        <div className="lg:col-span-8 space-y-6">
          <SplitTextReveal
            as="h1"
            immediate
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal text-primary tracking-tight leading-[1.04]"
          >
            Software systems built for clarity and scale.
          </SplitTextReveal>

          <p className="hero-animate text-lg sm:text-xl text-secondary max-w-2xl leading-relaxed">
            We build Visiblo for AI brand visibility analytics, Perioxia CRM for product-led teams, and custom data platforms engineered for long-term reliability.
          </p>

          <div className="hero-animate flex flex-wrap gap-4 pt-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white hover:bg-[#3b5bdb] transition-colors"
            >
              Explore Products
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--border-subtle)] bg-surface px-6 py-3 text-sm font-medium text-primary hover:border-white/30 transition-colors"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Side: Live Products Index */}
        <div className="hero-animate lg:col-span-4 flex flex-col space-y-3">
          <h2 className="font-mono-tech text-xs text-secondary uppercase tracking-[0.2em] border-b border-[var(--border-subtle)] pb-3 mb-1">
            Live Products
          </h2>

          <a
            href="https://visiblo.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 rounded-lg surface-card hover:border-[var(--accent)] transition-colors group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-base font-semibold text-primary group-hover:text-[var(--accent)] transition-colors">
                Visiblo
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-secondary">
                visiblo.in ↗
              </span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              AI visibility analytics across 150+ search and answer surfaces.
            </p>
          </a>

          <a
            href="https://crm.perioxia.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 rounded-lg surface-card hover:border-[var(--accent)] transition-colors group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-base font-semibold text-primary group-hover:text-[var(--accent)] transition-colors">
                Perioxia CRM
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-secondary">
                crm.perioxia.com ↗
              </span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              Structured 6-stage pipeline CRM for product-led operations.
            </p>
          </a>

          <a
            href="https://erp.perioxia.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 rounded-lg surface-card hover:border-[var(--accent)] transition-colors group"
          >
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-base font-semibold text-primary group-hover:text-[var(--accent)] transition-colors">
                Perioxia ERP
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-secondary">
                erp.perioxia.com ↗
              </span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              Unified operations platform for finance, inventory, and workflows.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
