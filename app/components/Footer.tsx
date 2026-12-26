"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import Logo from "./Logo";
import { CONTACT_INFO, OFFICE_LOCATIONS } from "../data/siteData";

const footerLinks = [
  { label: "Home", href: "/#hero" },
  { label: "Visiblo", href: "/products/visiblo" },
  { label: "Perioxia CRM", href: "/products/perioxia-crm" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Blogs", href: "/blogs" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const socialLinks = [
  { label: "WhatsApp", href: CONTACT_INFO.whatsappHref },
  { label: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { label: CONTACT_INFO.secondaryEmail, href: `mailto:${CONTACT_INFO.secondaryEmail}` },
  { label: "Phone", href: CONTACT_INFO.phoneHref },
  { label: "LinkedIn", href: CONTACT_INFO.linkedinHref },
];

export default function Footer() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Footer Quick Inquiry",
          email,
          message: "Callback requested via footer quick inquiry form.",
        }),
      });
    } catch {
      // Non-blocking fallback for environments without SMTP configured
    }
    setEmail("");
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-transparent">
      <div className="container mx-auto px-6 py-16 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] items-start">
        {/* Left: Direct callback */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-normal text-primary leading-tight">
            Ready to discuss your software architecture?
          </h2>
          <p className="mt-4 text-sm text-secondary max-w-xl">
            Leave your email for a callback, or reach us directly by email or phone. We respond within one business day.
          </p>
          <form
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
              placeholder="name@company.com"
              className="w-full sm:max-w-xs rounded-md border border-[var(--border-subtle)] bg-surface px-4 py-2.5 text-sm text-primary placeholder:text-secondary/60 focus:border-[var(--accent)] focus:outline-none transition-colors"
              required
            />
            <button
              type="submit"
              className="shrink-0 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3b5bdb] transition-colors"
            >
              {submitted ? "Requested" : "Request Callback"}
            </button>
          </form>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-secondary">
            <span>
              {submitted
                ? "Thanks, we will follow up shortly."
                : "Direct:"}
            </span>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-primary hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${CONTACT_INFO.secondaryEmail}`}
              className="text-primary hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              {CONTACT_INFO.secondaryEmail}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={CONTACT_INFO.phoneHref}
              className="text-primary hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Right: Company directory */}
        <div className="rounded-lg surface-card p-8">
          <Logo className="mb-5" />
          <p className="text-sm text-secondary leading-relaxed">
            Perioxia Technology builds Visiblo, Perioxia CRM, and custom data platforms.
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-secondary mb-3">
                Explore
              </h3>
              <nav aria-label="Footer navigation" className="flex flex-col gap-2">
                {footerLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-secondary hover:text-primary transition-colors w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-6">
              {!isHomePage && (
                <div>
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-secondary mb-3">
                    Offices
                  </h3>
                  <ul className="space-y-1.5 text-sm text-secondary">
                    {OFFICE_LOCATIONS.map((office) => (
                      <li key={office.id}>{office.label}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-secondary mb-3">
                  Connect
                </h3>
                <div className="flex flex-col gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-sm text-secondary hover:text-primary transition-colors break-all w-fit"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border-subtle)]">
        <div className="container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!isHomePage && (
            <p className="font-mono-tech text-xs text-secondary">
              New Delhi · Gurugram, Haryana · Noida, Uttar Pradesh
            </p>
          )}
          <p className="text-xs text-secondary">
            © {new Date().getFullYear()} Perioxia Technology. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
