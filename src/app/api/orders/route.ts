import { NextResponse } from "next/server";
import { measurementOrderSchema } from "@/lib/validation";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";

export async function GET() {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({ ok: true, orders: [] });
    }

    const db = await getDatabase();
    const docs = await db
      .collection("orders")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const orders = docs.map((doc) => ({
      ...doc,
      _id: String(doc._id),
    }));

    return NextResponse.json({ ok: true, orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = measurementOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check all required measurement fields.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const orderData = parsed.data;
    const referenceCode = `A1-${Date.now().toString(36).toUpperCase().slice(-8)}`;
    const createdAt = new Date().toISOString();

    let savedToDb = false;

    if (isMongoConfigured()) {
      try {
        const db = await getDatabase();
        await db.collection("orders").insertOne({
          referenceCode,
          ...orderData,
          status: "new",
          createdAt,
        });
        savedToDb = true;
      } catch (dbError) {
        console.error("MongoDB order insert error:", dbError);
      }
    }

    const whatsappUrl = buildOrderWhatsAppUrl(orderData, referenceCode);

    return NextResponse.json({
      ok: true,
      referenceCode,
      savedToDb,
      whatsappUrl,
    });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to submit order" },
      { status: 500 }
    );
  }
}