import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/lemonsqueezy";
import { saveOrder, getSkillBySlug, updateOrderStatus } from "@/lib/skills";
import type { Order } from "@/lib/skills";

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-signature") || "";

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const payload = JSON.parse(rawBody);
    const eventName = payload.meta?.event_name;
    const orderData = payload.data?.attributes;

    if (!eventName || !orderData) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    if (eventName === "order_created") {
      const customData = orderData.first_order_item?.product_options?.custom_data || {};
      const skillSlug = customData.skill_slug as string;

      const skill = await getSkillBySlug(skillSlug);
      if (!skill) {
        console.warn(`[LS Webhook] Unknown skill slug: ${skillSlug}`);
        return NextResponse.json({ error: "Unknown skill" }, { status: 400 });
      }

      const order: Order = {
        id: String(orderData.id),
        skillSlug,
        customerEmail: orderData.user_email || "",
        customerName: orderData.user_name || "",
        status: "paid",
        paidAt: orderData.created_at || new Date().toISOString(),
      };

      await saveOrder(order);
      console.log(`[LS Webhook] Order ${order.id} paid for ${skillSlug}`);
    }

    if (eventName === "order_refunded") {
      const orderId = String(orderData.id);
      await updateOrderStatus(orderId, "refunded");
      console.log(`[LS Webhook] Order ${orderId} refunded`);
    }

    return NextResponse.json({ received: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Webhook error";
    console.error("[LS Webhook] Error:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
