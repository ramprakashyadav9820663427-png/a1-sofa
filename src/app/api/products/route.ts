import { NextResponse } from "next/server";
import { z } from "zod";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";

const productSchema = z.object({
  nameEn: z.string().trim().min(2, "English name is required"),
  nameNe: z.string().trim().min(2, "Nepali name is required"),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, or hyphens"),
  category: z.string().trim().min(2, "Category is required"),
  shortDescriptionEn: z.string().trim().min(4),
  shortDescriptionNe: z.string().trim().optional(),
  startingPriceNpr: z.number().nonnegative().nullable().optional(),
  fabricEn: z.string().trim().optional(),
  lengthInches: z.number().min(10).max(300).optional(),
  depthInches: z.number().min(10).max(200).optional(),
  heightInches: z.number().min(10).max(200).optional(),
  images: z.array(z.string().trim().min(1)).min(1, "Add at least 1 photo"),
  featured: z.boolean().optional(),
});

export async function GET() {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({ ok: true, products: [] });
    }

    const db = await getDatabase();
    const products = await db
      .collection("products")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      ok: true,
      products: products.map((p) => ({ ...p, _id: String(p._id) })),
    });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json(
        { ok: false, error: "MONGODB_URI is not configured in .env.local" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const existing = await db
      .collection("products")
      .findOne({ slug: parsed.data.slug });

    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Product with this slug already exists" },
        { status: 409 }
      );
    }

    const doc = {
      ...parsed.data,
      shortDescriptionNe:
        parsed.data.shortDescriptionNe || parsed.data.shortDescriptionEn,
      startingPriceNpr: parsed.data.startingPriceNpr ?? null,
      fabricEn: parsed.data.fabricEn || "Custom Choice",
      lengthInches: parsed.data.lengthInches ?? 84,
      depthInches: parsed.data.depthInches ?? 35,
      heightInches: parsed.data.heightInches ?? 34,
      featured: Boolean(parsed.data.featured),
      createdAt: new Date(),
    };

    const result = await db.collection("products").insertOne(doc);

    return NextResponse.json(
      { ok: true, product: { ...doc, _id: String(result.insertedId) } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save product" },
      { status: 500 }
    );
  }
}