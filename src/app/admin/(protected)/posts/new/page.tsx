"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MarkdownEditor from "@/components/admin/MarkdownEditor";

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    slug: "", title: "", titleZh: "", description: "", descriptionZh: "",
    date: new Date().toISOString().split("T")[0],
    tags: "", tagsZh: "", content: "", contentZh: "", published: false,
  });

  function update(key: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(published: boolean) {
    setSaving(true); setError("");
    const body = {
      slug: form.slug, title: form.title, titleZh: form.titleZh,
      description: form.description, descriptionZh: form.descriptionZh,
      date: form.date,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      tagsZh: form.tagsZh.split(",").map((t) => t.trim()).filter(Boolean),
      content: form.content, contentZh: form.contentZh, published,
    };
    const res = await fetch("/api/posts", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    if (res.ok) router.push("/admin");
    else { const d = await res.json(); setError(d.error || "创建失败"); setSaving(false); }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.slug || !form.title || !form.titleZh) { setError("请填写 Slug、英文标题和中文标题"); return; }
    await handleSave(form.published);
  }

  return (
    <div>
      <h1 className="mb-8 text-xl font-medium text-stone-800" style={{ fontFamily: "'DM Serif Display', serif" }}>新建文章</h1>

      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <Section title="基本信息">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Slug" hint="URL 标识，如 my-article">
              <input value={form.slug} onChange={(e) => update("slug", e.target.value)} placeholder="article-slug" required className="cms-input w-full" />
            </Field>
            <Field label="日期">
              <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required className="cms-input w-full" />
            </Field>
          </div>
        </Section>

        <Section title="标题与简介">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="标题（英文）">
              <input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="English Title" required className="cms-input w-full" />
            </Field>
            <Field label="标题（中文）">
              <input value={form.titleZh} onChange={(e) => update("titleZh", e.target.value)} placeholder="中文标题" required className="cms-input w-full" />
            </Field>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="简介（英文）">
              <textarea value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="English description..." rows={3} required className="cms-input w-full resize-none" />
            </Field>
            <Field label="简介（中文）">
              <textarea value={form.descriptionZh} onChange={(e) => update("descriptionZh", e.target.value)} placeholder="中文简介..." rows={3} required className="cms-input w-full resize-none" />
            </Field>
          </div>
        </Section>

        <Section title="标签">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="英文" hint="逗号分隔"><input value={form.tags} onChange={(e) => update("tags", e.target.value)} placeholder="AI, LLM, Tutorial" className="cms-input w-full" /></Field>
            <Field label="中文" hint="逗号分隔"><input value={form.tagsZh} onChange={(e) => update("tagsZh", e.target.value)} placeholder="AI, 大语言模型, 教程" className="cms-input w-full" /></Field>
          </div>
        </Section>

        <Section title="正文">
          <div className="grid gap-4 lg:grid-cols-2">
            <MarkdownEditor value={form.content} onChange={(v) => update("content", v)} label="英文" placeholder="Write in Markdown..." />
            <MarkdownEditor value={form.contentZh} onChange={(v) => update("contentZh", v)} label="中文" placeholder="用 Markdown 撰写..." />
          </div>
        </Section>

        <Section title="发布">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.published} onChange={(e) => update("published", e.target.checked)}
              className="h-4 w-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500 focus:ring-offset-0" />
            <div>
              <span className="text-sm font-medium text-stone-700">创建后立即发布</span>
              <p className="text-xs text-stone-400">不勾选则保存为草稿</p>
            </div>
          </label>
        </Section>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="cms-btn cms-btn-primary">
            {saving ? "保存中..." : "创建文章"}
          </button>
          <a href="/admin" className="cms-btn cms-btn-secondary">取消</a>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="cms-card p-5">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-stone-400">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-stone-600">{label}</span>
      {children}
      {hint && <p className="mt-1 text-[11px] text-stone-400">{hint}</p>}
    </label>
  );
}
