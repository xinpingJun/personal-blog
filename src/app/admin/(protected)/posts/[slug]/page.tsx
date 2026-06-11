"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import MarkdownEditor from "@/components/admin/MarkdownEditor";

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
  published: boolean;
}

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const slugFromUrl = params.slug as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState<PostForm>({
    slug: "", title: "", titleZh: "", description: "", descriptionZh: "",
    date: "", tags: "", tagsZh: "", content: "", contentZh: "", published: false,
  });

  useEffect(() => {
    fetch(`/api/posts/${slugFromUrl}`)
      .then((r) => { if (!r.ok) throw new Error("not found"); return r.json(); })
      .then((data) => {
        setForm({
          slug: data.slug, title: data.title, titleZh: data.titleZh,
          description: data.description, descriptionZh: data.descriptionZh,
          date: data.date,
          tags: (data.tags || []).join(", "),
          tagsZh: (data.tagsZh || []).join(", "),
          content: data.content, contentZh: data.contentZh,
          published: data.published,
        });
        setLoading(false);
      })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [slugFromUrl]);

  function update(key: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(publishAndDeploy = false) {
    setSaving(true);
    setError("");

    const body = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      tagsZh: form.tagsZh.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const res = await fetch(`/api/posts/${slugFromUrl}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "保存失败");
      setSaving(false);
      return;
    }

    if (publishAndDeploy) {
      const deployRes = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer true" },
        body: JSON.stringify({ slug: form.slug }),
      });
      const deployData = await deployRes.json();
      if (!deployRes.ok) {
        setError(deployData.error || "部署失败");
        setSaving(false);
        return;
      }
    }

    router.push("/admin");
  }

  if (loading) return <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">加载中...</div>;
  if (notFound) return (
    <div className="rounded-2xl border bg-white p-12 text-center">
      <p className="text-gray-500">文章不存在</p>
      <a href="/admin" className="mt-4 inline-block text-sm text-purple-600 hover:text-purple-500">&larr; 返回文章列表</a>
    </div>
  );

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">编辑文章</h1>

      {error && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

      <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-5">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">基本信息</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Slug（URL 标识）">
              <input value={form.slug} onChange={(e) => update("slug", e.target.value)} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" />
            </Field>
            <Field label="日期" hint="YYYY-MM-DD">
              <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" />
            </Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">标题与描述</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="标题（英文）"><input value={form.title} onChange={(e) => update("title", e.target.value)} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
            <Field label="标题（中文）"><input value={form.titleZh} onChange={(e) => update("titleZh", e.target.value)} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="简介（英文）"><textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
            <Field label="简介（中文）"><textarea value={form.descriptionZh} onChange={(e) => update("descriptionZh", e.target.value)} rows={3} required className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">标签</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="英文标签" hint="逗号分隔"><input value={form.tags} onChange={(e) => update("tags", e.target.value)} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
            <Field label="中文标签" hint="逗号分隔"><input value={form.tagsZh} onChange={(e) => update("tagsZh", e.target.value)} className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100" /></Field>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">文章内容</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            <MarkdownEditor value={form.content} onChange={(v) => update("content", v)} label="正文（英文 / Markdown）" placeholder="Write your article in Markdown..." />
            <MarkdownEditor value={form.contentZh} onChange={(v) => update("contentZh", v)} label="正文（中文 / Markdown）" placeholder="用 Markdown 撰写文章..." />
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">发布状态</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.published} onChange={(e) => update("published", e.target.checked)} className="h-5 w-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
            <div>
              <span className="text-sm font-medium text-gray-700">已发布</span>
              <p className="text-xs text-gray-400">不勾选则保存为草稿，前台不可见</p>
            </div>
          </label>
        </div>

        <div className="flex gap-3 flex-wrap">
          <button type="submit" disabled={saving} className="rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700 disabled:opacity-50">
            {saving ? "保存中..." : "保存"}
          </button>
          <button type="button" disabled={saving} onClick={() => handleSave(true)} className="rounded-xl bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:opacity-50">
            {saving ? "处理中..." : "保存并发布"}
          </button>
          <a href="/admin" className="rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">取消</a>
        </div>
      </form>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </label>
  );
}
