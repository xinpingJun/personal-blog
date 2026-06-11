"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

interface PostForm {
  slug: string;
  title: string;
  titleZh: string;
  description: string;
  descriptionZh: string;
  date: string;
  tags: string;
  tagsZh: string;
  content: string;
  contentZh: string;
}

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState<PostForm>({
    slug: "",
    title: "",
    titleZh: "",
    description: "",
    descriptionZh: "",
    date: "",
    tags: "",
    tagsZh: "",
    content: "",
    contentZh: "",
  });

  useEffect(() => {
    fetch(`/api/posts/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then((data) => {
        setForm({
          slug: data.slug,
          title: data.title,
          titleZh: data.titleZh,
          description: data.description,
          descriptionZh: data.descriptionZh,
          date: data.date,
          tags: (data.tags || []).join(", "),
          tagsZh: (data.tagsZh || []).join(", "),
          content: data.content,
          contentZh: data.contentZh,
        });
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [slug]);

  function update(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const body = {
      ...form,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      tagsZh: form.tagsZh
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const res = await fetch(`/api/posts/${slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json();
      setError(data.error || "保存失败");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
        加载中...
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="rounded-2xl border bg-white p-12 text-center">
        <p className="text-gray-500">文章不存在</p>
        <a
          href="/admin"
          className="mt-4 inline-block text-sm text-purple-600 hover:text-purple-500"
        >
          &larr; 返回文章列表
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">编辑文章</h1>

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
            <Field label="Slug（URL 标识）">
              <input
                value={form.slug}
                onChange={(e) => update("slug", e.target.value)}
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
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="标题（中文）">
              <input
                value={form.titleZh}
                onChange={(e) => update("titleZh", e.target.value)}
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
                rows={3}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="简介（中文）">
              <textarea
                value={form.descriptionZh}
                onChange={(e) => update("descriptionZh", e.target.value)}
                rows={3}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
            标签（逗号分隔）
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="英文标签" hint="例如：AI, LLM, Tutorial">
              <input
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="AI, LLM, Tutorial"
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="中文标签" hint="例如：AI, 大语言模型, 教程">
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
                rows={10}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
              />
            </Field>
            <Field label="正文（中文）">
              <textarea
                value={form.contentZh}
                onChange={(e) => update("contentZh", e.target.value)}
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
            {saving ? "保存中..." : "保存修改"}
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
