import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getDatabase, isMongoConfigured } from "@/lib/mongodb";
import { measurementOrderSchema } from "@/lib/validation";
import { buildOrderWhatsAppUrl } from "@/lib/whatsapp";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = measurementOrderSchema.safeParse(body);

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

    const data = parsed.data;
    const orderId = `A1-${randomUUID().slice(0, 8).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    let savedToDatabase = false;

    if (isMongoConfigured()) {
      const db = await getDatabase();
      await db.collection("orders").insertOne({
        orderId,
        ...data,
        status: "pending",
        createdAt: new Date(createdAt),
      });
      savedToDatabase = true;
    }

    const whatsappUrl = buildOrderWhatsAppUrl(data, orderId);

    return NextResponse.json(
      {
        ok: true,
        orderId,
        savedToDatabase,
        whatsappUrl,
        createdAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order submission error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your order right now. Please try WhatsApp directly.",
      },
      { status: 500 }
    );
  }
}