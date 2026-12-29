import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";

export async function GET() {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({ ok: true, products: [] });
    }

    const db = await getDatabase();
    const docs = await db
      .collection("products")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const products = docs.map((doc) => ({
      ...doc,
      _id: String(doc._id),
    }));

    return NextResponse.json({ ok: true, products });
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
        { ok: false, error: "MongoDB is not configured" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";

    if (!name || !description) {
      return NextResponse.json(
        { ok: false, error: "Product name and description are required." },
        { status: 400 }
      );
    }

    const slug =
      typeof body.slug === "string" && body.slug.trim()
        ? body.slug.trim()
        : name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const doc = {
      name,
      nameNe:
        typeof body.nameNe === "string" && body.nameNe.trim()
          ? body.nameNe.trim()
          : name,
      slug,
      category:
        typeof body.category === "string" && body.category.trim()
          ? body.category.trim()
          : "l-shape",
      price:
        typeof body.price === "number" && body.price > 0 ? body.price : null,
      description,
      images: Array.isArray(body.images) ? body.images.slice(0, 6) : [],
      featured: Boolean(body.featured),
      createdAt: new Date().toISOString(),
    };

    const db = await getDatabase();
    const result = await db.collection("products").insertOne(doc);

    return NextResponse.json({
      ok: true,
      id: String(result.insertedId),
      product: { ...doc, _id: String(result.insertedId) },
    });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save product" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json(
        { ok: false, error: "MongoDB is not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const slug = searchParams.get("slug");

    if (!id && !slug) {
      return NextResponse.json(
        { ok: false, error: "Product id or slug is required." },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    let filter: Record<string, unknown> = {};

    if (id && ObjectId.isValid(id)) {
      filter = { _id: new ObjectId(id) };
    } else if (slug) {
      filter = { slug };
    } else {
      filter = { slug: id };
    }

    const result = await db.collection("products").deleteOne(filter);

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/products error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to delete product" },
      { status: 500 }
    );
  }
}