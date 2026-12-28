import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import SupportChatFloat from "@/components/layout/SupportChatFloat";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "A1 Sofa — Luxury Custom Sofa & Furniture in Bharatpur, Chitwan",
    template: "%s | A1 Sofa Bharatpur",
  },
  description:
    "Discover handcrafted luxury sofas, beds, chairs, daraz, office and hospital furniture in Bharatpur, Chitwan, Nepal. Submit exact measurements in inches and confirm your order on WhatsApp.",
  keywords: [
    "sofa in Bharatpur",
    "sofa showroom Chitwan",
    "custom sofa Nepal",
    "L shape sofa Bharatpur",
    "A1 Sofa",
    "furniture Bharatpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.domain,
    siteName: "A1 Sofa",
    title: "A1 Sofa — Luxury Custom Sofa & Furniture in Bharatpur, Chitwan",
    description:
      "Browse luxury sofa & furniture designs, enter exact measurements in inches, and order directly from A1 Sofa showroom in Bharatpur, Nepal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-cream text-espresso antialiased flex flex-col">
        <LanguageProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <SupportChatFloat />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}