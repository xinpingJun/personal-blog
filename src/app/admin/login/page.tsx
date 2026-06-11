"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));

    if (password === "admin123" || password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_authenticated", "true");
      router.replace("/admin");
    } else {
      setError("密码错误");
      setLoading(false);
    }
  }

  return (
    <div className="cms-body flex min-h-screen items-center justify-center px-4" style={{background: "#f5f2ef"}}>
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <h1 className="text-3xl tracking-tight text-stone-800" style={{ fontFamily: "'DM Serif Display', serif" }}>
            <span className="inline-block w-8 h-8 rounded-full bg-amber-600 text-white text-base leading-8 mr-2 align-middle">C</span>
            Content
          </h1>
          <p className="mt-2 text-sm text-stone-400" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            管理你的博客内容
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-stone-500">密码</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="输入管理员密码" autoFocus className="cms-input w-full" />
            </div>
            {error && <p className="text-center text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading}
              className="cms-btn cms-btn-primary w-full justify-center py-2.5">
              {loading ? "验证中..." : "登录"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-stone-400">
          <a href="/" className="hover:text-stone-600 transition-colors">&larr; 返回博客首页</a>
        </p>
      </div>
    </div>
  );
}
