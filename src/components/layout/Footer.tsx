"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  const { lang, t } = useLanguage();
  const year = 2026;
  const whatsappUrl = buildQuickInquiryWhatsAppUrl(lang);

  return (
    <footer className="bg-espresso text-cream border-t border-gold/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-espresso-light font-display text-xl font-bold text-gold">
                A1
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-cream leading-none">
                  {siteConfig.brandName[lang]}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-gold-light">
                  Bharatpur • Chitwan
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-cream/80">
              {siteConfig.tagline[lang]}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gold px-4 text-xs font-semibold text-espresso hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t.nav.whatsapp}
              </a>
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cream/30 px-4 text-xs font-semibold text-cream hover:border-gold hover:text-gold-light transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                {t.nav.callNow}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-light mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link href="/" className="hover:text-gold-light transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/collection"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.nav.collection}
                </Link>
              </li>
              <li>
                <Link
                  href="/measure"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.nav.measure}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-light mb-4">
              {t.footer.policies}
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link
                  href="/delivery"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.footer.delivery}
                </Link>
              </li>
              <li>
                <Link
                  href="/warranty"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.footer.warranty}
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.footer.returns}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-gold-light transition-colors"
                >
                  {t.footer.privacy}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl font-semibold text-gold-light mb-4">
              {t.footer.visitShowroom}
            </h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                <span>{siteConfig.contact.address[lang]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                <span>{siteConfig.contact.hours[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/65">
          <p>
            © {year} {siteConfig.fullBusinessName[lang]}. {t.footer.rights}
          </p>
          <p className="text-center sm:text-right max-w-md">
            {t.footer.placeHolderNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
