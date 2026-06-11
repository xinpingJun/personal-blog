"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (sessionStorage.getItem("admin_authenticated") === "true") {
      setAuthed(true);
    } else {
      router.replace("/admin/login");
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-400">加载中...</p>
      </div>
    );
  }

  if (!authed) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-6">
            <a href="/admin" className="text-lg font-bold text-gray-800">
              CMS
            </a>
            <nav className="flex gap-4 text-sm">
              <a href="/admin" className="text-gray-600 hover:text-gray-900">
                文章列表
              </a>
              <a
                href="/admin/posts/new"
                className="text-gray-600 hover:text-gray-900"
              >
                新建文章
              </a>
              <a
                href="/admin/import"
                className="text-gray-600 hover:text-gray-900"
              >
                Obsidian 导入
              </a>
            </nav>
          </div>
          <button
            onClick={() => {
              sessionStorage.removeItem("admin_authenticated");
              window.location.href = "/admin/login";
            }}
            className="rounded-lg px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-100"
          >
            退出
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
