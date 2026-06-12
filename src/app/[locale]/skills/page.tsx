"use client";

import { useEffect, useState } from "react";

interface SkillPack {
  slug: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  price: number;
  currency: string;
  imageUrl?: string;
  highlights: string[];
}

function formatPrice(cents: number, currency: string): string {
  if (currency === "cny") return `¥${(cents / 100).toFixed(0)}`;
  return `$${(cents / 100).toFixed(2)}`;
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillPack[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/skills")
      .then((r) => r.json())
      .then((data) => {
        setSkills(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleBuy(slug: string) {
    setBuying(slug);
    try {
      const res = await fetch(`/api/skills/${slug}/checkout`, { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "创建订单失败");
      }
    } catch {
      alert("网络错误");
    } finally {
      setBuying(null);
    }
  }

  return (
    <div className="px-6 pt-28 pb-16">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6 h-1 w-12 rounded-full bg-[var(--color-accent)]" />
        <h1
          className="text-4xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl"
          style={{ fontFamily: "'DM Serif Display', serif" }}
        >
          Skill 包
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
          AI 开发者的实用工具箱 — 提示词模板、工作流配置、开箱即用的代码片段。
        </p>

        <div className="my-8 h-px bg-[var(--color-border)]" />

        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-[var(--color-muted)]">
            加载中...
          </div>
        ) : skills.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-[var(--color-muted)]">Skill 包准备中，敬请期待</p>
          </div>
        ) : (
          <div className="space-y-6">
            {skills.map((skill) => (
              <div
                key={skill.slug}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all hover:border-[var(--color-accent)] hover:shadow-sm"
              >
                {skill.imageUrl && (
                  <img
                    src={skill.imageUrl}
                    alt={skill.name}
                    className="mb-4 h-40 w-full rounded-lg object-cover"
                  />
                )}

                <h2
                  className="text-xl font-semibold text-[var(--color-text)]"
                  style={{ fontFamily: "'DM Serif Display', serif" }}
                >
                  {skill.name}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {skill.description}
                </p>

                {skill.highlights && skill.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5">
                    {skill.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                        <span className="mt-0.5 text-[var(--color-accent)]">✦</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <span
                    className="text-2xl font-bold text-[var(--color-text)]"
                    style={{ fontFamily: "'DM Serif Display', serif" }}
                  >
                    {formatPrice(skill.price, skill.currency)}
                  </span>
                  <button
                    onClick={() => handleBuy(skill.slug)}
                    disabled={buying === skill.slug}
                    className="rounded-lg bg-[var(--color-accent)] px-6 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110 disabled:opacity-50"
                  >
                    {buying === skill.slug ? "跳转中..." : "立即购买"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
