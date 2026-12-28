"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  const { lang } = useLanguage();
  const whatsappUrl = buildQuickInquiryWhatsAppUrl(lang);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        lang === "ne" ? "WhatsApp मा सम्पर्क गर्नुहोस्" : "Chat with A1 Sofa on WhatsApp"
      }
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-whatsapp px-4 sm:px-5 text-white shadow-lg shadow-espresso/20 transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/50"
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold">
        {lang === "ne" ? "WhatsApp" : "WhatsApp"}
      </span>
    </a>
  );
}