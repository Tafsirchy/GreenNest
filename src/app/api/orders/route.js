import { NextResponse } from "next/server";
import { getPlantById } from "@/data/plants";
import { calculateOrderTotals, getVariantPrice } from "@/utils/pricing";

export async function POST(request) {
  try {
    const body = await request.json();
    const { items, shipping, deliveryMethod = "standard", paymentMethod = "card", cardLast4, promoCode } =
      body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart items are required." }, { status: 400 });
    }
    if (!shipping?.fullName?.trim() || !shipping?.email?.includes("@")) {
      return NextResponse.json({ error: "Valid shipping name and email are required." }, { status: 400 });
    }

    // Authoritative server-side price recalculation from catalog
    const verifiedItems = items.map((item) => {
      const catalogPlant = getPlantById(item.plantId);
      const unitPrice = catalogPlant
        ? getVariantPrice(catalogPlant.price, item.potSize)
        : Number(item.unitPrice) || 0;
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
      return {
        ...item,
        unitPrice,
        quantity,
      };
    });

    const subtotal = verifiedItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const totals = calculateOrderTotals({ subtotal, deliveryMethod, promoCode });

    const year = new Date().getFullYear();
    const orderId = `GN-${year}-${Math.floor(1000 + Math.random() * 9000)}`;

    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "Confirmed",
      items: verifiedItems,
      shipping,
      deliveryMethod,
      paymentMethod,
      cardLast4: paymentMethod === "card" ? cardLast4 || "4242" : null,
      promoCode: totals.appliedPromo?.code || null,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shippingCost: totals.shipping,
      total: totals.total,
    };

    return NextResponse.json({ ok: true, order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid order payload." }, { status: 400 });
  }
}
