"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    slug: "",
    title: "",
    titleZh: "",
    description: "",
    descriptionZh: "",
    date: new Date().toISOString().split("T")[0],
    tags: "",
    tagsZh: "",
    content: "",
    contentZh: "",
  });

  function update(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body = {
      slug: form.slug,
      title: form.title,
      titleZh: form.titleZh,
      description: form.description,
      descriptionZh: form.descriptionZh,
      date: form.date,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      tagsZh: form.tagsZh
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      content: form.content,
      contentZh: form.contentZh,
    };

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json();
      setError(data.error || "创建失败");
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">新建文章</h1>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
            基本信息
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Slug（URL 标识）" hint="如：my-article">
              <input
                value={form.slug}
                onChange={(e) => update("slug", e.target.value)}
                placeholder="article-slug"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="日期" hint="YYYY-MM-DD">
              <input
                type="date"
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
            标题与描述
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="标题（英文）">
              <input
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="English Title"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="标题（中文）">
              <input
                value={form.titleZh}
                onChange={(e) => update("titleZh", e.target.value)}
                placeholder="中文标题"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="简介（英文）">
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="English description..."
                rows={3}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="简介（中文）">
              <textarea
                value={form.descriptionZh}
                onChange={(e) => update("descriptionZh", e.target.value)}
                placeholder="中文简介..."
                rows={3}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
            标签
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="标签（英文）" hint="逗号分隔，如：AI, LLM, Tutorial">
              <input
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="AI, LLM, Tutorial"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="标签（中文）" hint="逗号分隔，如：AI, 教程">
              <input
                value={form.tagsZh}
                onChange={(e) => update("tagsZh", e.target.value)}
                placeholder="AI, 大语言模型, 教程"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
            文章内容
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="正文（英文）">
              <textarea
                value={form.content}
                onChange={(e) => update("content", e.target.value)}
                placeholder="Full article content in English..."
                rows={10}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="正文（中文）">
              <textarea
                value={form.contentZh}
                onChange={(e) => update("contentZh", e.target.value)}
                placeholder="完整的中文文章内容..."
                rows={10}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700 disabled:opacity-50"
          >
            {saving ? "保存中..." : "创建文章"}
          </button>
          <a
            href="/admin"
            className="rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            取消
          </a>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </span>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </label>
  );
}
