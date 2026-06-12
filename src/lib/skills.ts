import { Redis } from "@upstash/redis";

/* ───── Types ───── */

export interface SkillPack {
  slug: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  price: number;           // cents (e.g. 1990 = ¥19.90)
  currency: string;        // "cny"
  blobUrl: string;         // Vercel Blob URL for the downloadable zip
  imageUrl?: string;
  buyUrl?: string;        // external purchase link (afdian, etc)       // optional preview image
  highlights: string[];    // feature bullet points
}

export interface Order {
  id: string;              // LS order identifier
  skillSlug: string;
  customerEmail: string;
  customerName: string;
  status: "paid" | "refunded" | "expired";
  paidAt: string;          // ISO date
  downloadToken?: string;  // one-time download token
}

/* ───── Redis helpers ───── */

const SKILLS_KEY = "skills";
const ORDERS_KEY_PREFIX = "order:";

let _redis: Redis | null = null;
function redis(): Redis | null {
  if (_redis) return _redis;
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (url && token) _redis = new Redis({ url, token });
  return _redis;
}

/* ───── Skill Pack CRUD ───── */

export async function getAllSkills(locale: string): Promise<SkillPack[]> {
  const r = redis();
  if (!r) return [];
  const skills = await r.get<SkillPack[]>(SKILLS_KEY);
  if (!Array.isArray(skills)) return [];
  return skills;
}

export async function getSkillBySlug(slug: string): Promise<SkillPack | null> {
  const r = redis();
  if (!r) return null;
  const skills = await r.get<SkillPack[]>(SKILLS_KEY);
  if (!Array.isArray(skills)) return null;
  return skills.find((s) => s.slug === slug) ?? null;
}

export async function saveSkills(skills: SkillPack[]): Promise<void> {
  const r = redis();
  if (r) await r.set(SKILLS_KEY, skills);
}

/* ───── Order CRUD ───── */

export async function saveOrder(order: Order): Promise<void> {
  const r = redis();
  if (r) await r.set(`${ORDERS_KEY_PREFIX}${order.id}`, order);
}

export async function getOrder(orderId: string): Promise<Order | null> {
  const r = redis();
  if (!r) return null;
  return (await r.get<Order>(`${ORDERS_KEY_PREFIX}${orderId}`)) ?? null;
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"]
): Promise<void> {
  const order = await getOrder(orderId);
  if (!order) return;
  order.status = status;
  await saveOrder(order);
}
