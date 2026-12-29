import { NextResponse } from "next/server";
import { z } from "zod";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";

const categorySchema = z.object({
  nameEn: z.string().trim().min(2, "English name is required"),
  nameNe: z.string().trim().min(2, "Nepali name is required"),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, or hyphens"),
  image: z.string().trim().optional(),
});

export async function GET() {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({ ok: true, categories: [] });
    }
    const db = await getDatabase();
    const categories = await db
      .collection("categories")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      ok: true,
      categories: categories.map((c) => ({ ...c, _id: String(c._id) })),
    });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load categories" },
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
    const parsed = categorySchema.safeParse(body);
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
      .collection("categories")
      .findOne({ slug: parsed.data.slug });

    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Category with this slug already exists" },
        { status: 409 }
      );
    }

    const doc = {
      ...parsed.data,
      image: parsed.data.image || "/images/categories/l-shape.jpg",
      createdAt: new Date(),
    };

    const result = await db.collection("categories").insertOne(doc);

    return NextResponse.json(
      { ok: true, category: { ...doc, _id: String(result.insertedId) } },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to create category" },
      { status: 500 }
    );
  }
}