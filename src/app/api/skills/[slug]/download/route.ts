import { NextRequest, NextResponse } from "next/server";
import { getOrder, getSkillBySlug } from "@/lib/skills";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const orderId = request.nextUrl.searchParams.get("order");

  if (!orderId) {
    return NextResponse.json({ error: "Missing order parameter" }, { status: 400 });
  }

  const order = await getOrder(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  if (order.status !== "paid") {
    return NextResponse.json({ error: "Order not paid" }, { status: 402 });
  }

  if (order.skillSlug !== slug) {
    return NextResponse.json({ error: "Order mismatch" }, { status: 400 });
  }

  const skill = await getSkillBySlug(slug);
  if (!skill) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }

  return NextResponse.redirect(skill.blobUrl);
}
