"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import MarkdownEditor from "@/components/admin/MarkdownEditor";

interface PostForm {
  slug: string; title: string; titleZh: string;
  description: string; descriptionZh: string;
  date: string; tags: string; tagsZh: string;
  content: string; contentZh: string; published: boolean;
}

export default function EditPostPage() {
  const router = useRouter(); const params = useParams();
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
      .then((r) => { if (!r.ok) throw Error(); return r.json(); })
      .then((data) => {
        setForm({
          slug: data.slug, title: data.title, titleZh: data.titleZh,
          description: data.description, descriptionZh: data.descriptionZh, date: data.date,
          tags: (data.tags || []).join(", "), tagsZh: (data.tagsZh || []).join(", "),
          content: data.content, contentZh: data.contentZh, published: data.published,
        });
        setLoading(false);
      })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [slugFromUrl]);

  function update(key: string, value: string | boolean) { setForm((prev) => ({ ...prev, [key]: value })); }

  async function handleSave(publishAndDeploy = false) {
    setSaving(true); setError("");
    const body = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      tagsZh: form.tagsZh.split(",").map((t) => t.trim()).filter(Boolean),
    };
    const res = await fetch(`/api/posts/${slugFromUrl}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    if (!res.ok) { const d = await res.json(); setError(d.error || "保存失败"); setSaving(false); return; }
    if (publishAndDeploy) {
      const dr = await fetch("/api/deploy", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer true" },
        body: JSON.stringify({ slug: form.slug }),
      });
      if (!dr.ok) { const d = await dr.json(); setError(d.error || "部署失败"); setSaving(false); return; }
    }
    router.push("/admin");
  }

  if (loading) return <div className="cms-card flex items-center justify-center py-16 text-sm text-stone-400"><span className="mr-2 h-4 w-4 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" />加载中...</div>;
  if (notFound) return <div className="cms-card py-16 text-center"><p className="text-sm text-stone-400">文章不存在</p><a href="/admin" className="mt-3 inline-block text-sm text-amber-600 hover:text-amber-700">&larr; 返回</a></div>;

  return (
    <div>
      <h1 className="mb-8 text-xl font-medium text-stone-800" style={{ fontFamily: "'DM Serif Display', serif" }}>编辑文章</h1>

      {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

      <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-5">
        <Section title="基本信息">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Slug"><input value={form.slug} onChange={(e) => update("slug", e.target.value)} required className="cms-input w-full" /></Field>
            <Field label="日期"><input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} required className="cms-input w-full" /></Field>
          </div>
        </Section>

        <Section title="标题与简介">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="标题（英文）"><input value={form.title} onChange={(e) => update("title", e.target.value)} required className="cms-input w-full" /></Field>
            <Field label="标题（中文）"><input value={form.titleZh} onChange={(e) => update("titleZh", e.target.value)} required className="cms-input w-full" /></Field>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="简介（英文）"><textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} required className="cms-input w-full resize-none" /></Field>
            <Field label="简介（中文）"><textarea value={form.descriptionZh} onChange={(e) => update("descriptionZh", e.target.value)} rows={3} required className="cms-input w-full resize-none" /></Field>
          </div>
        </Section>

        <Section title="标签">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="英文" hint="逗号分隔"><input value={form.tags} onChange={(e) => update("tags", e.target.value)} className="cms-input w-full" /></Field>
            <Field label="中文" hint="逗号分隔"><input value={form.tagsZh} onChange={(e) => update("tagsZh", e.target.value)} className="cms-input w-full" /></Field>
          </div>
        </Section>

        <Section title="正文">
          <div className="grid gap-4 lg:grid-cols-2">
            <MarkdownEditor value={form.content} onChange={(v) => update("content", v)} label="英文" placeholder="Write in Markdown..." />
            <MarkdownEditor value={form.contentZh} onChange={(v) => update("contentZh", v)} label="中文" placeholder="用 Markdown 撰写..." />
          </div>
        </Section>

        <Section title="发布状态">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.published} onChange={(e) => update("published", e.target.checked)}
              className="h-4 w-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500 focus:ring-offset-0" />
            <div>
              <span className="text-sm font-medium text-stone-700">已发布</span>
              <p className="text-xs text-stone-400">不勾选则保存为草稿，前台不可见</p>
            </div>
          </label>
        </Section>

        <div className="flex gap-3 pt-2 flex-wrap">
          <button type="submit" disabled={saving} className="cms-btn cms-btn-primary">
            {saving ? "保存中..." : "保存"}
          </button>
          <button type="button" disabled={saving} onClick={() => handleSave(true)} className="cms-btn cms-btn-green">
            {saving ? "处理中..." : "保存并发布"}
          </button>
          <a href="/admin" className="cms-btn cms-btn-secondary">取消</a>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="cms-card p-5"><h2 className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-stone-400">{title}</h2>{children}</div>;
}
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1 block text-xs font-medium text-stone-600">{label}</span>{children}{hint && <p className="mt-1 text-[11px] text-stone-400">{hint}</p>}</label>;
}
