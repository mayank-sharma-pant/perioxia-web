"use client";

import { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Mail, MapPin, Phone } from "lucide-react";
import SplitTextReveal from "./ui/SplitTextReveal";
import { CONTACT_INFO, OFFICE_LOCATIONS } from "../data/siteData";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const container = useRef<HTMLElement | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
        immediateRender: false,
        clipPath: "inset(0 0 100% 0)",
        y: 16,
        duration: 0.6,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "clipPath,transform",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send");

      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Something went wrong. Please email us directly at info@perioxia.com.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={container}
      id="contact"
      className="relative py-28 border-t border-[var(--border-subtle)]"
    >
      <div className="container mx-auto px-6 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-start">
        <div className="contact-item space-y-8">
          <div>
            <SplitTextReveal
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-primary"
            >
              Contact Our Team
            </SplitTextReveal>
            <p className="mt-4 text-base text-secondary max-w-xl leading-relaxed">
              Interested in Visiblo, Perioxia CRM, Perioxia ERP, or custom software engineering? Reach our teams in New Delhi; Gurugram, Haryana; and Noida, Uttar Pradesh.
            </p>
          </div>

          {/* Direct Contact Channels */}
          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-2.5 rounded-md border border-[var(--border-subtle)] bg-surface px-4 py-2.5 text-primary hover:border-white/30 transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              {CONTACT_INFO.email}
            </a>
            <a
              href={`mailto:${CONTACT_INFO.secondaryEmail}`}
              className="inline-flex items-center gap-2.5 rounded-md border border-[var(--border-subtle)] bg-surface px-4 py-2.5 text-primary hover:border-white/30 transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              {CONTACT_INFO.secondaryEmail}
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-md border border-[var(--border-subtle)] bg-surface px-4 py-2.5 text-primary hover:border-white/30 transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>

          {/* Office Locations */}
          <div>
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-secondary mb-4">
              Office Locations
            </h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.id}
                  className="rounded-lg surface-card p-5"
                >
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    <MapPin
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{office.label}</span>
                  </div>
                  <p className="mt-2 text-xs text-secondary leading-relaxed">
                    {office.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-item rounded-lg surface-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono-tech text-xs uppercase tracking-[0.15em] text-secondary"
              >
                Name
              </label>
              <input
                id="contact-name"
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-dark)] px-4 py-3 text-sm text-primary placeholder:text-secondary/60 focus:border-[var(--accent)] focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="font-mono-tech text-xs uppercase tracking-[0.15em] text-secondary"
              >
                Email
              </label>
              <input
                id="contact-email"
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-dark)] px-4 py-3 text-sm text-primary placeholder:text-secondary/60 focus:border-[var(--accent)] focus:outline-none"
                placeholder="name@company.com"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="font-mono-tech text-xs uppercase tracking-[0.15em] text-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                className="mt-2 w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-dark)] px-4 py-3 text-sm text-primary placeholder:text-secondary/60 focus:border-[var(--accent)] focus:outline-none h-32 resize-none"
                placeholder="Tell us what you are building"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3b5bdb] disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {submitted && (
              <p className="text-sm text-secondary">
                Thanks. We will get back to you shortly.
              </p>
            )}
            {error && <p className="text-sm text-red-400">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
