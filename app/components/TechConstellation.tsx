"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { X, ExternalLink, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

interface PanelRow {
  label: string;
  value: string;
}

interface Panel {
  name: string;
  status: string;
  desc: string;
  cta: string;
  href: string;
  internalHref: string;
  imageSrc: string;
  imageAlt: string;
  previewTitle: string;
  previewRows: PanelRow[];
  fullDescription: string;
  keyFeatures: string[];
  technologies: string[];
  timeline: string;
  teamSize: string;
}

const panels: Panel[] = [
  {
    name: "Visiblo",
    status: "Production",
    desc: "Visibility analytics for AI-first brands tracking citations and mentions across answer engines.",
    cta: "Visit Visiblo",
    href: "https://visiblo.in/",
    internalHref: "/products/visiblo",
    imageSrc: "/images/visiblo-preview.svg",
    imageAlt: "Visiblo AI brand visibility trend chart across 152 tracked surfaces",
    previewTitle: "Signal Coverage",
    previewRows: [
      { label: "Tracked surfaces", value: "152" },
      { label: "Coverage score", value: "84%" },
      { label: "Visibility delta", value: "+12%" },
    ],
    fullDescription:
      "Visiblo is a visibility analytics platform purpose-built for brands operating in AI-first search. It tracks how and where your brand appears across AI-powered search surfaces, knowledge panels, and recommendation engines, giving teams measurable signals to improve citation share.",
    keyFeatures: [
      "Real-time tracking across 150+ AI-powered surfaces",
      "Coverage scoring with competitive benchmarking",
      "Visibility delta tracking over time",
      "Actionable signal reports with prioritized recommendations",
      "Dashboard with team-level views and alerts",
      "API access for custom integrations",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Vercel", "TailwindCSS"],
    timeline: "3 months build + ongoing iteration",
    teamSize: "2 engineers + 1 designer",
  },
  {
    name: "Perioxia CRM",
    status: "Production",
    desc: "A focused CRM built for product-led teams that value clean data models and predictable pipelines.",
    cta: "Visit Perioxia CRM",
    href: "https://crm.perioxia.com",
    internalHref: "/products/perioxia-crm",
    imageSrc: "/images/perioxia-crm-preview.svg",
    imageAlt: "Perioxia CRM 6-stage lifecycle pipeline and reporting grid diagram",
    previewTitle: "Pipeline Specification",
    previewRows: [
      { label: "Lifecycle stages", value: "6 stages" },
      { label: "Data schema", value: "Strict validation" },
      { label: "Access model", value: "Role-based" },
    ],
    fullDescription:
      "Perioxia CRM is engineered from the ground up for product-led teams who need a reliable, structured data foundation for managing customer relationships. Every layer, from the relational schema to the reporting grid, is designed for clean lifecycle tracking and internal tool integration.",
    keyFeatures: [
      "6-stage lifecycle pipeline with custom transitions",
      "Structured data model with validation at every layer",
      "Built-in reporting grid with exportable views",
      "Role-based access control for team management",
      "Integration-ready API for internal tool connectivity",
      "Audit logging for compliance and transparency",
    ],
    technologies: ["Next.js", "TypeScript", "SQLite", "Drizzle ORM", "TailwindCSS", "Node.js"],
    timeline: "Active production rollout",
    teamSize: "2 engineers",
  },
  {
    name: "Perioxia ERP",
    status: "Production",
    desc: "An operations platform that unifies finance, inventory, and internal workflows.",
    cta: "Visit Perioxia ERP",
    href: "https://erp.perioxia.com/",
    internalHref: "/capabilities",
    imageSrc: "/images/infrastructure-preview.svg",
    imageAlt: "Perioxia ERP unified operations architecture for finance and inventory",
    previewTitle: "Operations Core",
    previewRows: [
      { label: "Modules live", value: "Finance + Ops" },
      { label: "Workflow coverage", value: "Expanding" },
      { label: "System sync", value: "Connected" },
    ],
    fullDescription:
      "Perioxia ERP is our unified enterprise operations platform, built to connect finance, inventory, procurement, and internal workflows in one coherent system. Rather than stitching together disconnected tools, we are designing a single operational layer where teams can track resources, run processes, and make decisions from shared, reliable data.",
    keyFeatures: [
      "Unified finance and inventory modules",
      "Workflow automation for internal operations",
      "Shared data layer across business units",
      "Role-based access for ops and finance teams",
      "Audit trails for compliance-ready reporting",
      "Integration paths to CRM and internal tools",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "TailwindCSS", "Docker"],
    timeline: "Live, continuous expansion",
    teamSize: "2 engineers + ops partners",
  },
  {
    name: "Infrastructure & R&D",
    status: "Ongoing",
    desc: "Foundational engineering, system architecture reviews, and reliability practices powering our software.",
    cta: "Explore Capabilities",
    href: "/capabilities",
    internalHref: "/capabilities",
    imageSrc: "/images/infrastructure-preview.svg",
    imageAlt: "Perioxia Technology system architecture and R&D node topology diagram",
    previewTitle: "Delivery Cadence",
    previewRows: [
      { label: "Architecture maps", value: "Quarterly" },
      { label: "Integration audits", value: "Monthly" },
      { label: "Reliability reviews", value: "Weekly" },
    ],
    fullDescription:
      "Our engineering practice covers the foundational systems behind every product: architecture design, integration planning, reliability engineering, and continuous infrastructure improvement.",
    keyFeatures: [
      "Quarterly architecture mapping and review",
      "Monthly integration audits across all systems",
      "Weekly reliability reviews with incident tracking",
      "Infrastructure-as-code for reproducible environments",
      "Automated testing pipelines for continuous delivery",
      "Documentation-first approach for knowledge sharing",
    ],
    technologies: ["Node.js", "Docker", "GitHub Actions", "PostgreSQL", "Redis", "Terraform"],
    timeline: "Ongoing, continuous improvement",
    teamSize: "Full engineering team",
  },
];

export default function TechConstellation() {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [expandedProject, setExpandedProject] = useState<Panel | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panelsEls = gsap.utils.toArray<HTMLElement>(".product-panel");
      const container = stageRef.current;
      if (!container || panelsEls.length <= 1) return;

      const tween = gsap.to(container, {
        xPercent: -((panelsEls.length - 1) * 100) / panelsEls.length,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          pin: true,
          scrub: 0.8,
          start: "top top",
          end: () => `+=${window.innerWidth * (panelsEls.length - 1)}`,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            const idx = Math.round(self.progress * (panelsEls.length - 1));
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
    }, pinRef);

    ScrollTrigger.refresh();

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  useLayoutEffect(() => {
    if (expandedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [expandedProject]);

  const goToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(panels.length - 1, targetIndex));
    const st = scrollTriggerRef.current;
    if (st && panels.length > 1) {
      const progress = clamped / (panels.length - 1);
      const targetY = st.start + (st.end - st.start) * progress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    } else if (stageRef.current) {
      gsap.to(stageRef.current, {
        xPercent: -(clamped * 100) / panels.length,
        duration: 0.6,
        ease: "power3.out",
      });
      setActiveIndex(clamped);
    }
  };

  return (
    <>
      {/* Section Heading */}
      <section id="products" className="relative pt-24 pb-10 bg-transparent">
        <div className="container mx-auto px-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-4xl lg:text-6xl font-normal text-primary tracking-tight"
            >
              Product Ecosystem
            </SplitTextReveal>
          </div>
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-secondary">
            Slide 0{activeIndex + 1} / 0{panels.length}
          </p>
        </div>
      </section>

      {/* Pinned horizontal scroll */}
      <div
        ref={pinRef}
        className="relative h-screen w-full overflow-hidden bg-transparent flex flex-col justify-center"
      >
        <div
          ref={stageRef}
          className="flex h-[calc(100%-5rem)] items-center will-change-transform"
          style={{ width: `${panels.length * 100}vw` }}
        >
          {panels.map((panel) => (
            <div
              key={panel.name}
              className="product-panel h-full flex items-center justify-center px-6 md:px-12"
              style={{ width: "100vw" }}
            >
              <div
                className="w-full max-w-[1200px] mx-auto grid gap-8 lg:gap-14 lg:grid-cols-[1.1fr_0.9fr] items-center rounded-lg surface-card p-8 sm:p-12 cursor-pointer group hover:border-white/25 transition-colors"
                onClick={() => setExpandedProject(panel)}
              >
                {/* Left column */}
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-primary">
                      {panel.name}
                    </h3>
                    <span className="font-mono-tech text-xs uppercase tracking-wider text-secondary">
                      {panel.status}
                    </span>
                  </div>
                  <p className="mt-5 text-base text-secondary max-w-xl leading-relaxed">
                    {panel.desc}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedProject(panel);
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3b5bdb] transition-colors"
                    >
                      Specifications
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    {panel.status === "Production" ? (
                      <a
                        href={panel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${panel.cta} (opens in new tab)`}
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium text-primary hover:border-white/30 transition-colors"
                      >
                        {panel.cta}
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={panel.internalHref}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium text-primary hover:border-white/30 transition-colors"
                      >
                        {panel.cta}
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    )}
                    <Link
                      href={panel.internalHref}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-medium text-secondary hover:text-primary underline underline-offset-4 transition-colors"
                    >
                      Overview Page
                    </Link>
                  </div>
                </div>

                {/* Right column: preview & specification table */}
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-dark)] p-6">
                  <Image
                    src={panel.imageSrc}
                    alt={panel.imageAlt}
                    width={480}
                    height={140}
                    unoptimized
                    className="w-full h-auto rounded-md mb-5 border border-[var(--border-subtle)]"
                  />
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-secondary mb-4">
                    {panel.previewTitle}
                  </div>
                  <dl className="divide-y divide-[var(--border-subtle)]">
                    {panel.previewRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between py-2.5 text-sm"
                      >
                        <dt className="text-secondary">{row.label}</dt>
                        <dd className="font-mono-tech text-primary font-medium">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Slider Controls */}
        <div className="container mx-auto px-6 pb-8 flex items-center justify-between gap-4 z-20">
          <div className="flex flex-wrap items-center gap-2">
            {panels.map((panel, idx) => (
              <button
                key={panel.name}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors border ${
                  activeIndex === idx
                    ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                    : "bg-surface text-secondary border-[var(--border-subtle)] hover:text-primary hover:border-white/30"
                }`}
              >
                {panel.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous product slide"
              className="p-2.5 rounded-md border border-[var(--border-subtle)] bg-surface text-primary hover:border-white/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === panels.length - 1}
              aria-label="Next product slide"
              className="p-2.5 rounded-md border border-[var(--border-subtle)] bg-surface text-primary hover:border-white/30 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {expandedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-[100] flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/75"
              onClick={() => setExpandedProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
            />
            <motion.div
              className="relative z-10 w-[95vw] max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-8 md:p-10 shadow-2xl"
              initial={{ scale: 0.96, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                onClick={() => setExpandedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-md border border-[var(--border-subtle)] bg-surface text-secondary hover:text-primary transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-4 mb-2">
                <h2
                  id="modal-project-title"
                  className="text-3xl sm:text-4xl font-normal text-primary"
                >
                  {expandedProject.name}
                </h2>
                <span className="font-mono-tech px-2.5 py-1 rounded-md text-xs uppercase tracking-wider bg-surface text-secondary border border-[var(--border-subtle)]">
                  {expandedProject.status}
                </span>
              </div>

              <p className="mt-4 text-sm sm:text-base text-secondary leading-relaxed max-w-3xl">
                {expandedProject.fullDescription}
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-[var(--border-subtle)] bg-surface p-6">
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-secondary mb-4">
                    Key Features
                  </h3>
                  <ul className="space-y-2.5">
                    {expandedProject.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-primary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-surface p-6">
                    <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-secondary mb-4">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {expandedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech px-2.5 py-1 rounded-md text-xs text-primary border border-[var(--border-subtle)] bg-[var(--bg-dark)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-surface p-5">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-secondary">
                        Timeline
                      </p>
                      <p className="mt-2 text-sm font-medium text-primary">
                        {expandedProject.timeline}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-surface p-5">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-secondary">
                        Team
                      </p>
                      <p className="mt-2 text-sm font-medium text-primary">
                        {expandedProject.teamSize}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-4">
                {expandedProject.status === "Production" && (
                  <a
                    href={expandedProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#3b5bdb] transition-colors"
                  >
                    {expandedProject.cta}
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedProject(null)}
                  className="inline-flex items-center rounded-md border border-[var(--border-subtle)] px-6 py-2.5 text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
