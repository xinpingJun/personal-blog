"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "文章", icon: "◇" },
  { href: "/admin/posts/new", label: "新建", icon: "+" },
  { href: "/admin/import", label: "导入", icon: "↥" },
];

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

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
      <div className="cms-body flex min-h-screen items-center justify-center">
        <div className="h-5 w-5 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" />
      </div>
    );
  }

  if (!authed) return null;

  return (
    <div className="cms-body min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 h-14">
          <div className="flex items-center gap-8">
            <a
              href="/admin"
              className="flex items-center gap-2 text-sm font-medium text-stone-800"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-amber-600 text-xs text-white">
                C
              </span>
              <span className="text-base tracking-tight">Content</span>
            </a>
            <nav className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || 
                  (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition ${
                      isActive
                        ? "bg-amber-50 text-amber-800 font-medium"
                        : "text-stone-500 hover:text-stone-800 hover:bg-stone-100"
                    }`}
                  >
                    <span className="text-xs">{item.icon}</span>
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <button
            onClick={() => {
              sessionStorage.removeItem("admin_authenticated");
              window.location.href = "/admin/login";
            }}
            className="cms-btn cms-btn-ghost text-xs"
          >
            退出
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        {children}
      </main>
    </div>
  );
}
