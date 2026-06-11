import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { readPosts, savePosts, Post } from "@/lib/posts";

function slugify(text: string): string {
  // Remove Chinese characters and special chars, keep ASCII
  return text
    .toLowerCase()
    .replace(/[\u4e00-\u9fff]+/g, "") // remove CJK
    .replace(/[^\w\s-]/g, "")         // remove special chars
    .replace(/[\s_]+/g, "-")          // spaces to hyphens
    .replace(/^-+|-+$/g, "")          // trim hyphens
    .substring(0, 60) || "imported";
}

export async function POST(request: NextRequest) {
  try {
    const { filePath } = await request.json();

    if (!filePath || !fs.existsSync(filePath)) {
      return NextResponse.json({ error: "文件不存在" }, { status: 400 });
    }

    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split("\n");

    let title = "";
    let date = new Date().toISOString().split("T")[0];

    for (const line of lines) {
      const h1 = line.match(/^#\s+(.+)/);
      if (h1) { title = h1[1].trim(); break; }
    }

    if (!title) {
      title = path.basename(filePath, ".md");
    }

    const dateMatch = content.match(/(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) date = dateMatch[1];

    const slug = slugify(title);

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
      titleZh: title,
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
