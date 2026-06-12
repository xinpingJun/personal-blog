import { NextRequest, NextResponse } from "next/server";
import { getSkillBySlug } from "@/lib/skills";
import { createCheckoutLink } from "@/lib/lemonsqueezy";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const skill = await getSkillBySlug(slug);

  if (!skill) {
    return NextResponse.json({ error: "Skill pack not found" }, { status: 404 });
  }

  const variantId = Number(process.env[`SKILL_VARIANT_${slug.toUpperCase().replace(/-/g, "_")}`]);
  if (!variantId) {
    return NextResponse.json(
      { error: "Variant not configured. Set SKILL_VARIANT_<SLUG> env var." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const origin = request.headers.get("origin") || "https://personal-blog-eight-tan.vercel.app";

    const checkoutUrl = await createCheckoutLink({
      variantId,
      email: body.email,
      name: body.name,
      redirectUrl: `${origin}/skills/${slug}?checkout=success`,
      customData: { skill_slug: slug },
    });

    return NextResponse.json({ url: checkoutUrl });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Checkout creation failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
