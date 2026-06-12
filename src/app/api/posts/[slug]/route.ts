import { NextRequest, NextResponse } from "next/server";
import { readPosts, savePosts, Post } from "@/lib/posts";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = await readPosts();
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
    const posts = await readPosts();
    const index = posts.findIndex((p) => p.slug === slug);

    if (index === -1) {
      return NextResponse.json({ error: "文章不存在" }, { status: 404 });
    }

    if (body.slug && body.slug !== slug) {
      if (posts.some((p, i) => i !== index && p.slug === body.slug)) {
        return NextResponse.json(
          { error: "新 Slug 已被使用" },
          { status: 409 }
        );
      }
    }

    posts[index] = { ...posts[index], ...body };
    await savePosts(posts);
    return NextResponse.json(posts[index]);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "未知错误";
    console.error("[PUT] Update failed:", message, err);
    return NextResponse.json({ error: "更新失败", detail: message }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = await readPosts();
  const index = posts.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }

  posts.splice(index, 1);
  await savePosts(posts);
  return NextResponse.json({ success: true });
}
