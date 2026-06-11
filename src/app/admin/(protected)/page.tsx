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
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer true",
        },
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
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer true",
        },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      setDeployMsg(`${slug} 部署成功`);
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
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">文章管理</h1>
          <p className="mt-1 text-sm text-gray-500">
            共 {counts.all} 篇 · 已发布 {counts.published} · 草稿 {counts.draft}
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="/admin/import"
            className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            从 Obsidian 导入
          </a>
          <a
            href="/admin/posts/new"
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
          >
            新建文章
          </a>
          <button
            onClick={handleDeployAll}
            disabled={deploying}
            className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            {deploying ? "部署中..." : "部署全部"}
          </button>
        </div>
      </div>

      {deployMsg && (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {deployMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-xl bg-gray-100 p-1 w-fit">
        {(["all", "published", "draft"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
              tab === t
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {t === "all" ? "全部" : t === "published" ? "已发布" : "草稿"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          加载中...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          {tab === "draft" ? "没有草稿" : "还没有文章"}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => (
            <div
              key={post.slug}
              className="flex items-center justify-between rounded-2xl border bg-white px-6 py-4 transition hover:shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      post.published ? "bg-green-500" : "bg-amber-400"
                    }`}
                  />
                  <h3 className="truncate font-medium text-gray-900">
                    {post.titleZh || post.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                    {post.slug}
                  </span>
                  {!post.published && (
                    <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                      草稿
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-gray-400">{post.date}</p>
              </div>
              <div className="ml-4 flex shrink-0 items-center gap-1.5">
                {!post.published && (
                  <button
                    onClick={() => handleTogglePublish(post)}
                    className="rounded-lg px-3 py-1.5 text-sm text-green-600 hover:bg-green-50"
                  >
                    发布
                  </button>
                )}
                {post.published && (
                  <button
                    onClick={() => handleTogglePublish(post)}
                    className="rounded-lg px-3 py-1.5 text-sm text-amber-600 hover:bg-amber-50"
                  >
                    下架
                  </button>
                )}
                <button
                  onClick={() => handlePublishAndDeploy(post.slug)}
                  disabled={publishingSlug === post.slug}
                  className="rounded-lg px-3 py-1.5 text-sm text-purple-600 hover:bg-purple-50 disabled:opacity-50"
                >
                  {publishingSlug === post.slug ? "部署中..." : "部署此篇"}
                </button>
                <a
                  href={`/admin/posts/${post.slug}`}
                  className="rounded-lg px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100"
                >
                  编辑
                </a>
                <button
                  onClick={() => handleDelete(post.slug)}
                  className="rounded-lg px-3 py-1.5 text-sm text-red-500 hover:bg-red-50"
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
