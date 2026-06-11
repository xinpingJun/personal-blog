"use client";

import { useEffect, useState } from "react";

interface Post {
  slug: string;
  title: string;
  titleZh: string;
  date: string;
  published: boolean;
}

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"all" | "published" | "draft">("all");
  const [deploying, setDeploying] = useState(false);
  const [deployMsg, setDeployMsg] = useState("");
  const [publishingSlug, setPublishingSlug] = useState<string | null>(null);

  const fetchPosts = () => {
    setLoading(true);
    fetch("/api/posts")
      .then((r) => r.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(fetchPosts, []);

  const filtered =
    tab === "all" ? posts : posts.filter((p) => (tab === "published") === p.published);

  async function handleDelete(slug: string) {
    if (!confirm("确定要删除这篇文章吗？")) return;
    const res = await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    if (res.ok) setPosts((prev) => prev.filter((p) => p.slug !== slug));
  }

  async function handleTogglePublish(post: Post) {
    const res = await fetch(`/api/posts/${post.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.ok) fetchPosts();
  }

  async function handleDeployAll() {
    setDeploying(true);
    setDeployMsg("");
    try {
      const res = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer true" },
        body: JSON.stringify({}),
      });
      const data = await res.json();
      setDeployMsg(data.message || data.error || "部署完成");
    } catch {
      setDeployMsg("部署失败");
    } finally {
      setDeploying(false);
    }
  }

  async function handlePublishAndDeploy(slug: string) {
    setPublishingSlug(slug);
    setDeployMsg("");
    try {
      const res = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer true" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      setDeployMsg(`"${slug}" 已部署`);
    } catch {
      setDeployMsg("部署失败");
    } finally {
      setPublishingSlug(null);
    }
  }

  const counts = {
    all: posts.length,
    published: posts.filter((p) => p.published).length,
    draft: posts.filter((p) => !p.published).length,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-medium text-stone-800" style={{ fontFamily: "'DM Serif Display', serif" }}>
          文章
        </h1>
        <p className="mt-1 text-sm text-stone-400">
          共 {counts.all} 篇 · 已发布 {counts.published} · 草稿 {counts.draft}
        </p>
      </div>

      {/* Actions bar */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          {(["all", "published", "draft"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`cms-btn text-xs ${
                tab === t ? "cms-btn-primary" : "cms-btn-secondary"
              }`}
            >
              {t === "all" ? `全部 (${counts.all})` : t === "published" ? `已发布 (${counts.published})` : `草稿 (${counts.draft})`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDeployAll}
            disabled={deploying}
            className="cms-btn cms-btn-secondary text-xs"
          >
            {deploying ? (
              <><span className="h-3 w-3 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" /> 部署中...</>
            ) : "部署全部"}
          </button>
        </div>
      </div>

      {deployMsg && (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {deployMsg}
        </div>
      )}

      {/* Post list */}
      {loading ? (
        <div className="cms-card flex items-center justify-center py-16 text-sm text-stone-400">
          <span className="mr-2 h-4 w-4 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" />
          加载中...
        </div>
      ) : filtered.length === 0 ? (
        <div className="cms-card py-16 text-center">
          <p className="text-sm text-stone-400">
            {tab === "draft" ? "没有草稿" : "还没有文章"}
          </p>
          {tab !== "draft" && (
            <a
              href="/admin/posts/new"
              className="mt-3 inline-block text-sm text-amber-600 hover:text-amber-700"
            >
              创建第一篇 &rarr;
            </a>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((post) => (
            <div
              key={post.slug}
              className="cms-card flex items-center gap-4 px-5 py-3.5"
            >
              {/* Status dot */}
              <div className="shrink-0 flex items-center justify-center w-5">
                <div
                  className={`h-2 w-2 rounded-full ${
                    post.published ? "bg-emerald-500" : "bg-stone-300"
                  }`}
                />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-stone-800">
                    {post.titleZh || post.title}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-stone-400">
                    {post.slug}
                  </span>
                  {!post.published && (
                    <span className="shrink-0 rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 text-[10px] font-medium text-stone-500">
                      草稿
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-stone-400">{post.date}</p>
              </div>

              {/* Actions */}
              <div className="flex shrink-0 items-center gap-1">
                {!post.published ? (
                  <button
                    onClick={() => handleTogglePublish(post)}
                    className="cms-btn cms-btn-ghost text-[11px] text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    发布
                  </button>
                ) : (
                  <button
                    onClick={() => handleTogglePublish(post)}
                    className="cms-btn cms-btn-ghost text-[11px] text-stone-500 hover:text-stone-700"
                  >
                    下架
                  </button>
                )}
                <button
                  onClick={() => handlePublishAndDeploy(post.slug)}
                  disabled={publishingSlug === post.slug}
                  className="cms-btn cms-btn-ghost text-[11px] text-amber-600 hover:bg-amber-50 hover:text-amber-700 disabled:opacity-50"
                >
                  {publishingSlug === post.slug ? (
                    <><span className="h-3 w-3 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" /> 部署中</>
                  ) : "部署"}
                </button>
                <a
                  href={`/admin/posts/${post.slug}`}
                  className="cms-btn cms-btn-ghost text-[11px]"
                >
                  编辑
                </a>
                <button
                  onClick={() => handleDelete(post.slug)}
                  className="cms-btn cms-btn-danger text-[11px]"
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
