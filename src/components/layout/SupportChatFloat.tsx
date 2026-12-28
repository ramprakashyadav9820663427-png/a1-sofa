"use client";

import { useState, useRef, useEffect } from "react";
import { Headphones, X, Send, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { buildQuickInquiryWhatsAppUrl } from "@/lib/whatsapp";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
}

function getSmartReply(question: string, lang: "en" | "ne"): string {
  const q = question.toLowerCase();

  if (
    q.includes("phone") ||
    q.includes("number") ||
    q.includes("call") ||
    q.includes("contact") ||
    q.includes("whatsapp") ||
    q.includes("नम्बर") ||
    q.includes("फोन")
  ) {
    return lang === "ne"
      ? `📞 कल नम्बर: ${siteConfig.contact.phoneDisplay}\n💬 WhatsApp: ${siteConfig.contact.whatsappDisplay}\n👤 ओनर: ${siteConfig.ownerName}`
      : `📞 Calling: ${siteConfig.contact.phoneDisplay}\n💬 WhatsApp: ${siteConfig.contact.whatsappDisplay}\n👤 Owner: ${siteConfig.ownerName}`;
  }

  if (
    q.includes("time") ||
    q.includes("open") ||
    q.includes("hour") ||
    q.includes("समय")
  ) {
    return lang === "ne"
      ? `🕒 ${siteConfig.contact.hours.ne}`
      : `🕒 ${siteConfig.contact.hours.en}`;
  }

  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("where") ||
    q.includes("map") ||
    q.includes("ठेगाना") ||
    q.includes("कहाँ")
  ) {
    return lang === "ne"
      ? `📍 ठेगाना: ${siteConfig.contact.address.ne}`
      : `📍 Location: ${siteConfig.contact.address.en}`;
  }

  if (
    q.includes("order") ||
    q.includes("buy") ||
    q.includes("size") ||
    q.includes("measure") ||
    q.includes("अर्डर") ||
    q.includes("नाप")
  ) {
    return lang === "ne"
      ? `अर्डर गर्न सजिलो छ:\n1. Collection बाट डिजाइन छान्नुहोस्\n2. Custom Measure पेजमा इन्चमा नाप भर्नुहोस्\n3. WhatsApp मा सिधै पक्का गर्नुहोस्!`
      : `Ordering is simple:\n1. Pick a design from Collection\n2. Enter exact sizes in inches on Custom Measure\n3. Confirm price & delivery on WhatsApp!`;
  }

  if (
    q.includes("hospital") ||
    q.includes("bed") ||
    q.includes("chair") ||
    q.includes("daraz") ||
    q.includes("office") ||
    q.includes("दराज") ||
    q.includes("बेड") ||
    q.includes("हस्पिटल")
  ) {
    return lang === "ne"
      ? `हामीकहाँ सोफा, बेड, चेयर, घरको दराज, अफिस दराज/टेबल र हस्पिटल फर्निचर उपलब्ध छन्। Collection पेजमा गएर हेर्नुहोस् वा WhatsApp मा सोध्नुहोस्।`
      : `We offer Sofas, Beds, Chairs, Home Daraz, Office Daraz & Tables, and Hospital Furniture. Visit the Collection page or message us on WhatsApp!`;
  }

  if (
    q.includes("price") ||
    q.includes("rate") ||
    q.includes("cost") ||
    q.includes("मूल्य") ||
    q.includes("कति")
  ) {
    return lang === "ne"
      ? `कस्टम साइज र कपडा अनुसार मूल्य फरक हुन्छ। सही मूल्यको लागि WhatsApp (${siteConfig.contact.whatsappDisplay}) मा म्यासेज गर्नुहोस्।`
      : `Prices depend on custom size and fabric choice. Please message us on WhatsApp (${siteConfig.contact.whatsappDisplay}) for an exact quote.`;
  }

  return lang === "ne"
    ? `तपाईंको प्रश्नको लागि धन्यवाद! सही जानकारी र अर्डरको लागि कल (${siteConfig.contact.phoneDisplay}) वा WhatsApp (${siteConfig.contact.whatsappDisplay}) गर्नुहोस्।`
    : `Thanks for reaching out! For exact pricing, custom orders, or showroom visits, call ${siteConfig.contact.phoneDisplay} or chat on WhatsApp ${siteConfig.contact.whatsappDisplay}.`;
}

export default function SupportChatFloat() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text:
        lang === "ne"
          ? "नमस्ते! म A1 Sofa AI सपोर्ट हुँ। नम्बर, ठेगाना, समय, वा अर्डर बारे सोध्नुहोस्।"
          : "Hello! I'm A1 Sofa AI Support. Ask me about our phone number, location, timings, categories, or custom orders.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const reply = getSmartReply(trimmed, lang);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "bot", text: reply },
    ]);
    setInput("");
  };

  const whatsappUrl = buildQuickInquiryWhatsAppUrl(lang);

  return (
    <>
      {/* Chat Popup Window */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[330px] sm:w-[360px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-3xl border border-gold/40 bg-cream-card shadow-2xl shadow-espresso/25 flex flex-col max-h-[70vh]">
          {/* Header */}
          <div className="flex items-center justify-between bg-espresso px-5 py-4 text-cream">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold-light border border-gold/40">
                <Headphones className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold leading-none">
                  A1 Support
                </p>
                <p className="text-[11px] text-gold-light mt-0.5">
                  {lang === "ne" ? "तुरुन्त जवाफ" : "Instant Showroom Help"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close support chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-cream/15 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-espresso text-cream"
                      : "bg-cream-card border border-border-warm text-espresso"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2 border-t border-border-warm bg-cream-soft px-3 py-2">
            <a
              href={`tel:${siteConfig.contact.phoneRaw}`}
              className="inline-flex flex-1 min-h-[36px] items-center justify-center gap-1 rounded-full border border-espresso/20 bg-cream-card text-xs font-semibold text-espresso hover:border-gold"
            >
              <Phone className="h-3 w-3 text-gold-dark" />
              Call
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 min-h-[36px] items-center justify-center gap-1 rounded-full bg-whatsapp text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3 w-3" />
              WhatsApp
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-border-warm bg-cream-card p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "ne" ? "प्रश्न लेख्नुहोस्..." : "Ask a question..."
              }
              className="flex-1 min-h-[40px] rounded-full border border-border-warm bg-cream px-4 text-sm text-espresso focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-espresso text-gold-light hover:bg-espresso-light cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button (right above WhatsApp button) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Customer Support AI"
        className="fixed bottom-22 right-5 z-40 inline-flex h-13 items-center gap-2 rounded-full bg-espresso px-4 text-cream shadow-lg shadow-espresso/25 border border-gold/40 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <Headphones className="h-5 w-5 text-gold-light shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold">
          {lang === "ne" ? "सपोर्ट AI" : "Support AI"}
        </span>
      </button>
    </>
  );
}