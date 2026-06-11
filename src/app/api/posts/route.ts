import { NextRequest, NextResponse } from "next/server";
import { readPosts, savePosts, Post } from "@/lib/posts";

export async function GET(request: NextRequest) {
  const posts = await readPosts();
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get("filter");

  if (filter === "published") {
    return NextResponse.json(posts.filter((p) => p.published));
  }
  if (filter === "draft") {
    return NextResponse.json(posts.filter((p) => !p.published));
  }
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  try {
    const body: Post = await request.json();
    const posts = await readPosts();

    if (posts.some((p) => p.slug === body.slug)) {
      return NextResponse.json({ error: "Slug 已存在" }, { status: 409 });
    }

    posts.push({ ...body, published: body.published ?? false });
    await savePosts(posts);
    return NextResponse.json(posts[posts.length - 1], { status: 201 });
  } catch {
    return NextResponse.json({ error: "创建失败" }, { status: 400 });
  }
}
