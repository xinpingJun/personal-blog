import fs from "fs";
import path from "path";
import { Redis } from "@upstash/redis";

export interface Post {
  slug: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  date: string;
  tags: string[];
  tagsZh: string[];
  content: string;
  contentZh: string;
  published: boolean;
}

const KV_KEY = "posts";
const dataPath = path.join(process.cwd(), "data", "posts.json");

/** Lazily initialised Upstash Redis client using Vercel KV env vars */
let _redis: Redis | null = null;
function redis(): Redis | null {
  if (_redis) return _redis;
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (url && token) {
    _redis = new Redis({ url, token });
  }
  return _redis;
}

/** Read posts from Redis, fall back to JSON file */
async function readPosts(): Promise<Post[]> {
  const r = redis();
  if (r) {
    try {
      const posts = await r.get<Post[]>(KV_KEY);
      if (Array.isArray(posts)) return posts;
    } catch {
      // Redis unavailable — fall through to file
    }
  }
  try {
    const raw = fs.readFileSync(dataPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

/** Write posts to Redis (and locally to keep file in sync) */
async function savePosts(posts: Post[]): Promise<void> {
  // Always write locally for dev convenience
  try {
    const dir = path.dirname(dataPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), "utf-8");
  } catch {
    // Local write is best-effort
  }

  const r = redis();
  if (r) {
    try {
      await r.set(KV_KEY, posts);
    } catch {
      console.warn("[KV] Failed to write posts");
    }
  }
}

/* ───── Public API (unchanged signatures) ───── */

export async function getAllPosts(locale: string) {
  const posts = (await readPosts()).filter((p) => p.published);
  return posts.map((p) => ({
    slug: p.slug,
    title: locale === "zh" ? p.titleZh : p.title,
    description: locale === "zh" ? p.descriptionZh : p.description,
    date: p.date,
    tags: locale === "zh" ? p.tagsZh : p.tags,
  }));
}

export async function getPostBySlug(slug: string, locale: string) {
  const posts = await readPosts();
  const post = posts.find((p) => p.slug === slug && p.published);
  if (!post) return null;
  return {
    slug: post.slug,
    title: locale === "zh" ? post.titleZh : post.title,
    description: locale === "zh" ? post.descriptionZh : post.description,
    date: post.date,
    tags: locale === "zh" ? post.tagsZh : post.tags,
    content: locale === "zh" ? post.contentZh : post.content,
  };
}

export { readPosts, savePosts };
