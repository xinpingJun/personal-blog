import { NextRequest, NextResponse } from "next/server";
import { execSync } from "child_process";

export async function POST(request: NextRequest) {
  // Simple auth check — admin page sets sessionStorage("admin_authenticated")
  const authHeader = request.headers.get("authorization");
  if (authHeader !== "Bearer true") {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  try {
    const projectDir = process.cwd();

    execSync("git add -A", { cwd: projectDir });
    execSync('git commit -m "update posts via admin" --allow-empty', {
      cwd: projectDir,
    });
    execSync("vercel --prod --yes", { cwd: projectDir, stdio: "pipe" });

    return NextResponse.json({ success: true, message: "部署成功！" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "部署失败";
    return NextResponse.json(
      { error: "部署失败", detail: message },
      { status: 500 }
    );
  }
}
