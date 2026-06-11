import { NextRequest, NextResponse } from "next/server";
import { readPosts, Post } from "@/lib/posts";
import fs from "fs";
import path from "path";

const dataPath = path.join(process.cwd(), "data", "posts.json");

function savePosts(posts: Post[]) {
  fs.writeFileSync(dataPath, JSON.stringify(posts, null, 2), "utf-8");
}

export async function GET() {
  const posts = readPosts();
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  try {
    const body: Post = await request.json();
    const posts = readPosts();

    if (posts.some((p) => p.slug === body.slug)) {
      return NextResponse.json(
        { error: "Slug 已存在" },
        { status: 409 }
      );
    }

    posts.push(body);
    savePosts(posts);
    return NextResponse.json(body, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "创建失败" },
      { status: 400 }
    );
  }
}
