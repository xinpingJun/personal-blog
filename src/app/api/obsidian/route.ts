import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const VAULT_PATH = "/Users/coding/Documents/Obsidian";

export async function GET() {
  try {
    const files: { name: string; path: string; preview: string }[] = [];

    function walk(dir: string) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relPath = path.relative(VAULT_PATH, fullPath);
        // Skip hidden files and dirs
        if (entry.name.startsWith(".")) continue;
        if (entry.isDirectory()) {
          walk(fullPath);
        } else if (entry.name.endsWith(".md")) {
          const content = fs.readFileSync(fullPath, "utf-8");
          const preview = content
            .split("\n")
            .filter((l) => l.trim())
            .slice(0, 1)
            .join("")
            .replace(/^#+\s*/, "")
            .replace(/^>\s*/, "")
            .trim()
            .substring(0, 80);
          files.push({ name: relPath, path: fullPath, preview });
        }
      }
    }

    walk(VAULT_PATH);
    files.sort((a, b) => a.name.localeCompare(b.name));
    return NextResponse.json(files);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "读取失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
