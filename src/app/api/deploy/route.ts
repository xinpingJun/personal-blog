import { NextRequest, NextResponse } from "next/server";

/**
 * Triggers a Vercel deployment via Deploy Hook.
 * Set VERCEL_DEPLOY_HOOK_URL in your Vercel environment variables.
 * Create one at: Vercel Dashboard → Settings → Git → Deploy Hooks
 */
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== "Bearer true") {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  const hookUrl = process.env.VERCEL_DEPLOY_HOOK_URL;
  if (!hookUrl) {
    return NextResponse.json(
      { error: "未配置部署钩子，请在 Vercel 环境变量中设置 VERCEL_DEPLOY_HOOK_URL" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(hookUrl, { method: "POST" });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "部署触发失败", detail: text },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "部署已触发" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "部署失败";
    return NextResponse.json(
      { error: "部署失败", detail: message },
      { status: 500 }
    );
  }
}
