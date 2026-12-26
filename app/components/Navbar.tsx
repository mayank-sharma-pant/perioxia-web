"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/#hero", target: "#hero" },
  { label: "Products", href: "/#products", target: "#products" },
  { label: "Capabilities", href: "/capabilities", target: "#what-we-do" },
  { label: "Blogs", href: "/blogs", target: "#blogs" },
  { label: "FAQ", href: "/#faq", target: "#faq" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScrollState = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScrollState();
    window.addEventListener("scroll", handleScrollState, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollState);
  }, []);

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    href: string
  ) => {
    setMobileOpen(false);
    if ((href === "/capabilities" || href === "/blogs") && pathname !== "/") {
      return;
    }
    if (pathname === "/" && targetId.startsWith("#")) {
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    if (pathname !== "/" && href.startsWith("/#")) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-dark)]/95 backdrop-blur-md"
            : "border-b border-transparent bg-[var(--bg-dark)]/85 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            href="/#hero"
            onClick={(e) => handleScroll(e, "#hero", "/#hero")}
            className="hover:opacity-80 transition-opacity"
            aria-label="Perioxia Technology home"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.target, link.href)}
                className="nav-link text-sm font-medium text-primary hover:text-[var(--accent)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              onClick={(e) => handleScroll(e, "#contact", "/#contact")}
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3b5bdb] transition-colors"
            >
              Contact
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg border border-white/10 text-primary hover:border-[var(--accent)] transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Menu Panel */}
            <motion.nav
              aria-label="Mobile navigation"
              className="absolute top-20 left-0 right-0 border-b border-white/10 bg-[var(--bg-dark)]/95 backdrop-blur-md py-6 px-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.target, link.href)}
                    className="nav-link w-fit text-base font-medium text-primary hover:text-[var(--accent)] transition-colors py-2 border-b border-white/5"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/#contact"
                  onClick={(e) => handleScroll(e, "#contact", "/#contact")}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]/90 transition-colors"
                >
                  Contact
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
