import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { readPosts, savePosts, Post } from "@/lib/posts";

export async function POST(request: NextRequest) {
  try {
    const { filePath } = await request.json();

    if (!filePath || !fs.existsSync(filePath)) {
      return NextResponse.json({ error: "文件不存在" }, { status: 400 });
    }

    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split("\n");

    // Parse title from first heading
    let title = "";
    let titleZh = "";
    let date = new Date().toISOString().split("T")[0];

    for (const line of lines) {
      const h1 = line.match(/^#\s+(.+)/);
      if (h1) {
        title = h1[1].trim();
        titleZh = h1[1].trim();
        break;
      }
    }

    if (!title) {
      title = path.basename(filePath, ".md");
      titleZh = title;
    }

    // Try to find date in content
    const dateMatch = content.match(/(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) date = dateMatch[1];

    // Generate slug
    const slug = title
      .toLowerCase()
      .replace(/[^\w\u4e00-\u9fff]+/g, "-")
      .replace(/^-|-$/g, "")
      .substring(0, 60);

    // Check for duplicate slug
    const posts = readPosts();
    let finalSlug = slug;
    let counter = 1;
    while (posts.some((p) => p.slug === finalSlug)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    const newPost: Post = {
      slug: finalSlug,
      title,
      titleZh,
      description: content.substring(0, 150).replace(/[#*>`\n]/g, " ").trim(),
      descriptionZh: content.substring(0, 150).replace(/[#*>`\n]/g, " ").trim(),
      date,
      tags: [],
      tagsZh: [],
      content: content,
      contentZh: content,
      published: false,
    };

    posts.push(newPost);
    savePosts(posts);
    return NextResponse.json(newPost, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "导入失败";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
