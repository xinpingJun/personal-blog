import fs from "fs";
import path from "path";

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
}

const dataPath = path.join(process.cwd(), "data", "posts.json");

function readPosts(): Post[] {
  try {
    const raw = fs.readFileSync(dataPath, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function getAllPosts(locale: string) {
  const posts = readPosts();
  return posts.map((p) => ({
    slug: p.slug,
    title: locale === "zh" ? p.titleZh : p.title,
    description: locale === "zh" ? p.descriptionZh : p.description,
    date: p.date,
    tags: locale === "zh" ? p.tagsZh : p.tags,
  }));
}

export function getPostBySlug(slug: string, locale: string) {
  const posts = readPosts();
  const post = posts.find((p) => p.slug === slug);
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

/** Export for API use — reads raw data */
export { readPosts };
