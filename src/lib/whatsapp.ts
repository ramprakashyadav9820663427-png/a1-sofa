import { siteConfig } from "@/data/siteConfig";
import type { Language, MeasurementOrderInput } from "@/types";

export function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildQuickInquiryWhatsAppUrl(
  lang: Language,
  sofaName?: string
): string {
  if (sofaName) {
    const msg =
      lang === "ne"
        ? `नमस्ते A1 सोफा! मलाई "${sofaName}" बारे जानकारी र मूल्य थाहा पाउनु थियो।`
        : `Hello A1 Sofa! I would like to know more details and pricing for "${sofaName}".`;
    return buildWhatsAppUrl(msg);
  }

  const msg =
    lang === "ne"
      ? `नमस्ते A1 सोफा! मलाई कस्टम सोफा अर्डर / शोरूम भ्रमण बारे जानकारी चाहिएको छ।`
      : `Hello A1 Sofa! I would like to inquire about custom sofas and showroom visits in Bharatpur.`;
  return buildWhatsAppUrl(msg);
}

export function buildOrderWhatsAppUrl(
  order: MeasurementOrderInput,
  orderId: string
): string {
  const lines = [
    `*A1 Sofa — New Custom Order*`,
    `Order ID: ${orderId}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    order.sofaName ? `Selected Design: ${order.sofaName}` : null,
    ``,
    `*Measurements (Inches)*`,
    `Shape: ${order.shape === "l-shape" ? "L-Shape" : "Straight"}`,
    `Main Length: ${order.lengthInches}"`,
    order.shape === "l-shape" && order.sideLengthInches
      ? `Side Length: ${order.sideLengthInches}"`
      : null,
    `Depth: ${order.depthInches}" | Height: ${order.heightInches}"`,
    `Room Size: ${order.roomLengthInches}" x ${order.roomWidthInches}"`,
    `Door Width: ${order.doorWidthInches}"`,
    order.stairsWidthInches ? `Stairs Width: ${order.stairsWidthInches}"` : null,
    order.fabricPreference ? `Fabric: ${order.fabricPreference}` : null,
    order.colorPreference ? `Colour: ${order.colorPreference}` : null,
    order.notes ? `Notes: ${order.notes}` : null,
  ].filter((line): line is string => line !== null);

  return buildWhatsAppUrl(lines.join("\n"));
}