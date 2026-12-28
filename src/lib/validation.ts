import { z } from "zod";
import type { Language, MeasurementOrderInput } from "@/types";

export const measurementOrderSchema = z
  .object({
    customerName: z.string().trim().min(2, "Please enter your full name"),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d\s\-()]{7,20}$/, "Please enter a valid phone number"),
    email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
    address: z.string().trim().min(4, "Please enter your delivery address"),
    sofaSlug: z.string().trim().optional(),
    sofaName: z.string().trim().optional(),
    shape: z.enum(["straight", "l-shape"]),
    lengthInches: z.number().min(36, "Minimum length is 36 in").max(240, "Maximum length is 240 in"),
    sideLengthInches: z.number().min(36).max(200).optional(),
    depthInches: z.number().min(22, "Minimum depth is 22 in").max(55, "Maximum depth is 55 in"),
    heightInches: z.number().min(24, "Minimum height is 24 in").max(54, "Maximum height is 54 in"),
    roomLengthInches: z.number().min(60, "Room length must be at least 60 in").max(600),
    roomWidthInches: z.number().min(60, "Room width must be at least 60 in").max(600),
    doorWidthInches: z.number().min(18, "Door width must be at least 18 in").max(120),
    stairsWidthInches: z.number().min(18).max(120).optional(),
    fabricPreference: z.string().trim().max(120).optional(),
    colorPreference: z.string().trim().max(120).optional(),
    notes: z.string().trim().max(1000).optional(),
    language: z.enum(["en", "ne"]),
  })
  .superRefine((data, ctx) => {
    if (data.shape === "l-shape" && !data.sideLengthInches) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["sideLengthInches"],
        message: "Side length is required for L-shape sofas",
      });
    }
  });

export interface MeasurementWarning {
  id: string;
  level: "warning" | "info";
  message: string;
}

export function getMeasurementWarnings(
  input: Partial<MeasurementOrderInput>,
  lang: Language
): MeasurementWarning[] {
  const warnings: MeasurementWarning[] = [];

  const length = Number(input.lengthInches || 0);
  const side = Number(input.sideLengthInches || 0);
  const depth = Number(input.depthInches || 0);
  const height = Number(input.heightInches || 0);
  const roomL = Number(input.roomLengthInches || 0);
  const roomW = Number(input.roomWidthInches || 0);
  const doorW = Number(input.doorWidthInches || 0);
  const stairsW = Number(input.stairsWidthInches || 0);

  // Sofa length vs room length
  if (length > 0 && roomL > 0 && length > roomL - 12) {
    warnings.push({
      id: "room-length-tight",
      level: "warning",
      message:
        lang === "ne"
          ? `सोफाको लम्बाइ (${length}") कोठाको लम्बाइ (${roomL}") को धेरै नजिक वा ठूलो छ। कम्तीमा १२" खाली ठाउँ राख्नुहोस्।`
          : `Sofa length (${length}") leaves very little clearance in a ${roomL}" room. We recommend at least 12" walking space.`,
    });
  }

  // L-shape side vs room width
  if (input.shape === "l-shape" && side > 0 && roomW > 0 && side > roomW - 12) {
    warnings.push({
      id: "room-width-tight",
      level: "warning",
      message:
        lang === "ne"
          ? `L-सेपको साइड लम्बाइ (${side}") कोठाको चौडाइ (${roomW}") को धेरै नजिक वा ठूलो छ।`
          : `L-shape side length (${side}") is very close to or exceeds your room width (${roomW}").`,
    });
  }

  // Door clearance check
  if (doorW > 0 && height > 0 && depth > 0 && doorW < Math.min(height, depth)) {
    warnings.push({
      id: "door-tight",
      level: "warning",
      message:
        lang === "ne"
          ? `ढोकाको चौडाइ (${doorW}") सोफाको गहिराइ/उचाइ भन्दा सानो छ। हाम्रो टिमसँग अलग-अलग पार्टमा बनाउने बारे सल्लाह गर्नुहोस्।`
          : `Door width (${doorW}") is narrower than the sofa depth/height. Ask our showroom team about modular split delivery.`,
    });
  }

  // Stairs clearance check
  if (stairsW > 0 && height > 0 && depth > 0 && stairsW < Math.min(height, depth) + 2) {
    warnings.push({
      id: "stairs-tight",
      level: "warning",
      message:
        lang === "ne"
          ? `भर्‍याङको चौडाइ (${stairsW}") अलि साँघुरो हुन सक्छ। डेलिभरी अघि टिमले जाँच गर्नेछ।`
          : `Stairs width (${stairsW}") looks tight for safe turning. Our team will verify before production.`,
    });
  }

  // Unusual depth or height info
  if (depth > 0 && (depth < 28 || depth > 42)) {
    warnings.push({
      id: "unusual-depth",
      level: "info",
      message:
        lang === "ne"
          ? `सामान्य सोफाको गहिराइ ३०"–३८" हुन्छ। कृपया ${depth}" फेरि एकपटक जाँच गर्नुहोस्।`
          : `Standard sofa depth is usually 30"–38". Please double-check ${depth}".`,
    });
  }

  if (height > 0 && (height < 28 || height > 44)) {
    warnings.push({
      id: "unusual-height",
      level: "info",
      message:
        lang === "ne"
          ? `सामान्य सोफाको उचाइ ३०"–३८" हुन्छ। कृपया ${height}" फेरि एकपटक जाँच गर्नुहोस्।`
          : `Standard sofa height is usually 30"–38". Please double-check ${height}".`,
    });
  }

  return warnings;
}