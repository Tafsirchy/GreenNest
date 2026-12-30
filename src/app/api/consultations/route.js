import { NextResponse } from "next/server";
import { getExpertBySlug, SESSION_TYPES } from "@/data/experts";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      expertSlug,
      sessionId,
      date,
      timeSlot,
      plantName,
      customerName,
      customerEmail,
      notes = "",
    } = body || {};

    const expert = getExpertBySlug(expertSlug);
    const session = SESSION_TYPES.find((s) => s.id === sessionId);

    if (!expert || !session) {
      return NextResponse.json({ error: "Invalid expert or session format." }, { status: 400 });
    }
    if (!customerName?.trim() || !customerEmail?.includes("@") || !date || !timeSlot) {
      return NextResponse.json({ error: "Please complete all required booking fields." }, { status: 400 });
    }

    const booking = {
      id: `CON-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: "Scheduled",
      expertSlug: expert.slug,
      expertName: expert.name,
      expertRole: expert.role,
      sessionId: session.id,
      sessionTitle: session.title,
      sessionPriceLabel: session.priceLabel,
      date,
      timeSlot,
      plantName: plantName || "General indoor collection",
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      notes: String(notes).trim(),
    };

    return NextResponse.json({ ok: true, booking }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid booking request." }, { status: 400 });
  }
}
