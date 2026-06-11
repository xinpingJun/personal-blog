/**
 * One-time migration: import data/posts.json into Upstash Redis.
 * Usage: node scripts/migrate-to-kv.mjs
 *
 * Reads KV_REST_API_URL and KV_REST_API_TOKEN from the environment.
 * These are set automatically by Vercel after linking a KV store.
 */
import { Redis } from "@upstash/redis";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, "..", "data", "posts.json");

const KV_KEY = "posts";
const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;

if (!url || !token) {
  console.error("Missing KV_REST_API_URL / KV_REST_API_TOKEN env vars.");
  console.error("Run: vercel env pull .env.local");
  process.exit(1);
}

const redis = new Redis({ url, token });

try {
  const raw = fs.readFileSync(dataPath, "utf-8");
  const posts = JSON.parse(raw);

  if (!Array.isArray(posts) || posts.length === 0) {
    console.error("No posts found in data/posts.json");
    process.exit(1);
  }

  await redis.set(KV_KEY, posts);
  console.log(`Migrated ${posts.length} posts to Upstash Redis`);
} catch (err) {
  console.error("Migration failed:", err);
  process.exit(1);
}
