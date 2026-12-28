"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, MessageCircle, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export default function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/collection", label: t.nav.collection },
    { href: "/measure", label: t.nav.measure },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const whatsappUrl = buildQuickInquiryWhatsAppUrl(lang);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-border-warm shadow-sm"
          : "bg-cream border-b border-border-warm/60"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg py-1"
            aria-label="A1 Sofa Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-gold font-display text-lg font-bold tracking-wider border border-gold/40">
              A1
            </span>
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl font-semibold tracking-wide text-espresso">
                {siteConfig.brandName[lang]}
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-espresso-muted">
                Bharatpur • Chitwan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-espresso text-cream"
                      : "text-espresso-light hover:text-espresso hover:bg-cream-soft"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-cream-card px-3.5 py-2 text-xs font-semibold text-espresso hover:border-gold transition-colors cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-gold-dark" />
              {lang === "en" ? "नेपाली" : "EN"}
            </button>

            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-espresso/20 px-4 py-2.5 text-xs font-semibold text-espresso hover:border-gold hover:bg-cream-soft transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-gold-dark" />
              {t.nav.callNow}
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-5 py-2.5 text-xs font-semibold text-cream hover:bg-espresso-light transition-colors shadow-sm"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" />
              {t.nav.whatsapp}
            </a>
          </div>

          {/* Mobile Controls (large touch targets for iPhone/Android) */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 items-center gap-1 rounded-full border border-border-warm bg-cream-card px-3 text-xs font-semibold text-espresso active:scale-95 transition-transform"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-gold-dark" />
              {lang === "en" ? "ने" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-warm bg-cream-card text-espresso active:scale-95 transition-transform"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-border-warm bg-cream-card"
          >
            <nav className="mx-auto max-w-7xl px-4 py-5 space-y-2" aria-label="Mobile">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-espresso text-cream"
                        : "text-espresso hover:bg-cream-soft"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-3 border-t border-border-warm grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-espresso/20 bg-cream px-4 text-sm font-semibold text-espresso active:scale-95 transition-transform"
                >
                  <Phone className="h-4 w-4 text-gold-dark" />
                  {t.nav.callNow}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-espresso px-4 text-sm font-semibold text-cream active:scale-95 transition-transform"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  {t.nav.whatsapp}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}