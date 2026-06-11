"use client";

import { useEffect, useState } from "react";

interface Post {
  slug: string;
  title: string;
  titleZh: string;
  date: string;
}

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deploying, setDeploying] = useState(false);
  const [deployMsg, setDeployMsg] = useState("");

  useEffect(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleDelete(slug: string) {
    if (!confirm("确定要删除这篇文章吗？")) return;
    const res = await fetch(`/api/posts/${slug}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.slug !== slug));
    }
  }

  async function handleDeploy() {
    setDeploying(true);
    setDeployMsg("");
    try {
      const res = await fetch("/api/deploy", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("admin_authenticated")}`,
        },
      });
      const data = await res.json();
      setDeployMsg(data.message || data.error || "部署完成");
    } catch {
      setDeployMsg("部署失败");
    } finally {
      setDeploying(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">文章管理</h1>
          <p className="mt-1 text-sm text-gray-500">
            共 {posts.length} 篇文章
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="/admin/posts/new"
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
          >
            新建文章
          </a>
          <button
            onClick={handleDeploy}
            disabled={deploying}
            className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
          >
            {deploying ? "部署中..." : "部署到线上"}
          </button>
        </div>
      </div>

      {deployMsg && (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {deployMsg}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          加载中...
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          还没有文章，点击右上角新建
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.slug}
              className="flex items-center justify-between rounded-2xl border bg-white px-6 py-4 transition hover:shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-medium text-gray-900">
                    {post.titleZh || post.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                    {post.slug}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-gray-400">{post.date}</p>
              </div>
              <div className="ml-4 flex shrink-0 gap-2">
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
