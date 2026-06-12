/**
 * Lemon Squeezy helpers — create checkout links & verify webhooks.
 *
 * Requires env vars:
 *   LEMONSQUEEZY_API_KEY       — from LS Dashboard → Settings → API
 *   LEMONSQUEEZY_STORE_ID      — from LS Dashboard → Stores
 *   LEMONSQUEEZY_WEBHOOK_SECRET — from LS Dashboard → Webhooks
 */

const LS_API = "https://api.lemonsqueezy.com/v1";

function apiKey(): string {
  return process.env.LEMONSQUEEZY_API_KEY ?? "";
}

interface CheckoutOptions {
  variantId: number;
  email?: string;
  name?: string;
  redirectUrl?: string;
  customData?: Record<string, string>;
}

/**
 * Create a Lemon Squeezy checkout link for a product variant.
 * Returns the checkout URL that the user should be redirected to.
 */
export async function createCheckoutLink(
  opts: CheckoutOptions
): Promise<string> {
  const res = await fetch(`${LS_API}/checkouts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey()}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      data: {
        type: "checkouts",
        attributes: {
          checkout_data: {
            email: opts.email,
            name: opts.name,
            custom: opts.customData,
          },
          product_options: {
            redirect_url: opts.redirectUrl,
          },
        },
        relationships: {
          store: { data: { type: "stores", id: process.env.LEMONSQUEEZY_STORE_ID } },
          variant: { data: { type: "variants", id: String(opts.variantId) } },
        },
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`LS checkout error ${res.status}: ${body}`);
  }

  const json = await res.json();
  return json.data.attributes.url as string;
}

/**
 * Verify a Lemon Squeezy webhook signature.
 * Returns the parsed body if valid, null otherwise.
 */
export function verifyWebhookSignature(
  rawBody: string,
  signature: string
): boolean {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  if (!secret) return false;

  // LS uses HMAC-SHA256 with the webhook secret
  const crypto = require("crypto");
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  // Constant-time comparison
  if (signature.length !== expected.length) return false;

  let result = 0;
  for (let i = 0; i < signature.length; i++) {
    result |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return result === 0;
}
