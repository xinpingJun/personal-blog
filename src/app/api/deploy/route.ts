import { NextRequest, NextResponse } from "next/server";
import { execSync } from "child_process";

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== "Bearer true") {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const slug = body.slug as string | undefined;
    const projectDir = process.cwd();

    execSync("git add -A", { cwd: projectDir });
    const msg = slug
      ? `publish: ${slug}`
      : "update posts via admin";
    execSync(`git commit -m "${msg}" --allow-empty`, { cwd: projectDir });
    execSync("vercel --prod --yes", { cwd: projectDir, stdio: "pipe" });

    return NextResponse.json({ success: true, message: "部署成功" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "部署失败";
    return NextResponse.json(
      { error: "部署失败", detail: message },
      { status: 500 }
    );
  }
}
