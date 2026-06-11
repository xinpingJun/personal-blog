import { NextRequest, NextResponse } from "next/server";
import { readPosts, Post } from "@/lib/posts";
import fs from "fs";
import path from "path";

const dataPath = path.join(process.cwd(), "data", "posts.json");

function savePosts(posts: Post[]) {
  fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), "utf-8");
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = readPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }
  return NextResponse.json(post);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body: Partial<Post> = await request.json();
    const posts = readPosts();
    const index = posts.findIndex((p) => p.slug === slug);

    if (index === -1) {
      return NextResponse.json({ error: "文章不存在" }, { status: 404 });
    }

    // If slug changed, check for conflict
    if (body.slug && body.slug !== slug) {
      if (posts.some((p, i) => i !== index && p.slug === body.slug)) {
        return NextResponse.json(
          { error: "新 Slug 已被使用" },
          { status: 409 }
        );
      }
    }

    posts[index] = { ...posts[index], ...body };
    savePosts(posts);
    return NextResponse.json(posts[index]);
  } catch {
    return NextResponse.json({ error: "更新失败" }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = readPosts();
  const index = posts.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }

  posts.splice(index, 1);
  savePosts(posts);
  return NextResponse.json({ success: true });
}
