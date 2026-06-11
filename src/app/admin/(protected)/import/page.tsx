"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";

interface VaultFile {
  name: string;
  path: string;
  preview: string;
}

interface FolderGroup {
  folder: string;
  files: VaultFile[];
}

export default function ImportPage() {
  const router = useRouter();
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [importing, setImporting] = useState(false);
  const [imported, setImported] = useState<Set<string>>(new Set());
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/obsidian")
      .then((r) => r.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setFiles(list);
        // Expand all folders by default
        const folders = new Set<string>();
        for (const f of list) {
          const parts = f.name.split("/");
          if (parts.length > 1) {
            folders.add(parts[0]);
          }
        }
        setExpandedFolders(folders);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Group files by folder
  const groups = useMemo(() => {
    const map = new Map<string, VaultFile[]>();
    const root: VaultFile[] = [];

    const filtered = files.filter((f) =>
      f.name.toLowerCase().includes(search.toLowerCase())
    );

    for (const f of filtered) {
      const parts = f.name.split("/");
      if (parts.length > 1) {
        const folder = parts[0];
        if (!map.has(folder)) map.set(folder, []);
        map.get(folder)!.push(f);
      } else {
        root.push(f);
      }
    }

    const result: FolderGroup[] = [];
    if (root.length > 0) result.push({ folder: "", files: root });
    for (const [folder, folderFiles] of map) {
      result.push({ folder, files: folderFiles });
    }
    return result;
  }, [files, search]);

  const allKeys = useMemo(
    () => new Set(files.map((f) => f.path)),
    [files]
  );

  function toggleFile(path: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  }

  function toggleFolder(folderFiles: VaultFile[]) {
    const allSelected = folderFiles.every((f) => selected.has(f.path));
    setSelected((prev) => {
      const next = new Set(prev);
      for (const f of folderFiles) {
        if (allSelected) next.delete(f.path);
        else next.add(f.path);
      }
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === allKeys.size) {
      setSelected(new Set());
    } else {
      setSelected(new Set(allKeys));
    }
  }

  function toggleExpand(folder: string) {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folder)) next.delete(folder);
      else next.add(folder);
      return next;
    });
  }

  async function handleImportSelected() {
    if (selected.size === 0) return;
    setImporting(true);
    setMessage("");

    const paths = Array.from(selected);
    let success = 0;
    let fail = 0;

    for (const filePath of paths) {
      try {
        const res = await fetch("/api/obsidian/import", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filePath }),
        });
        if (res.ok) {
          success++;
          setImported((prev) => new Set(prev).add(filePath));
        } else {
          fail++;
        }
      } catch {
        fail++;
      }
    }

    setMessage(`导入完成：成功 ${success} 篇${fail > 0 ? `，失败 ${fail} 篇` : ""}`);
    setSelected(new Set());
    setImporting(false);
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">从 Obsidian 导入</h1>
        <p className="mt-1 text-sm text-gray-500">
          按文件夹浏览，勾选要导入的文章，批量导入为博客草稿
        </p>
      </div>

      {message && (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="mb-4 flex items-center gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索文件..."
          className="flex-1 max-w-md rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
        />
        {!search && (
          <>
            <button
              onClick={toggleAll}
              className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              {selected.size === allKeys.size ? "取消全选" : "全选"}
            </button>
            <span className="text-sm text-gray-400">
              已选 {selected.size} 篇
            </span>
            <button
              onClick={handleImportSelected}
              disabled={importing || selected.size === 0}
              className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700 disabled:opacity-50"
            >
              {importing ? `导入中 (${Array.from(imported).length}/${selected.size})...` : `导入所选 (${selected.size})`}
            </button>
          </>
        )}
      </div>

      {loading ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          加载 Obsidian 文件列表...
        </div>
      ) : groups.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-gray-400">
          {files.length === 0 ? "未找到 Obsidian 仓库" : "无匹配文件"}
        </div>
      ) : (
        <div className="space-y-4">
          {groups.map((group) => (
            <div key={group.folder || "__root__"}>
              {/* Folder header */}
              {group.folder ? (
                <div
                  onClick={() => toggleExpand(group.folder)}
                  className="mb-1 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <svg
                    className={`h-4 w-4 transition-transform ${expandedFolders.has(group.folder) ? "rotate-90" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-gray-400">📁</span>
                  <span>{group.folder}</span>
                  <span className="text-xs text-gray-400">
                    {group.files.length} 篇
                  </span>
                  {!search && (
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFolder(group.files); }}
                      className="ml-auto text-xs text-purple-600 hover:text-purple-500"
                    >
                      {group.files.every((f) => selected.has(f.path)) ? "取消全选" : "全选"}
                    </button>
                  )}
                </div>
              ) : null}

              {(!group.folder || expandedFolders.has(group.folder)) && (
                <div className={group.folder ? "ml-6 space-y-1" : "space-y-1"}>
                  {group.files.map((file) => {
                    const isSelected = selected.has(file.path);
                    const isImported = imported.has(file.path);
                    const displayName = group.folder
                      ? file.name.substring(group.folder.length + 1)
                      : file.name;

                    return (
                      <div
                        key={file.path}
                        onClick={() => !isImported && toggleFile(file.path)}
                        className={`flex items-center rounded-lg border px-4 py-2.5 transition cursor-pointer ${
                          isImported
                            ? "border-green-200 bg-green-50 opacity-60"
                            : isSelected
                            ? "border-purple-200 bg-purple-50"
                            : "border-transparent bg-white hover:border-gray-200 hover:shadow-sm"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={isImported}
                          onChange={() => toggleFile(file.path)}
                          onClick={(e) => e.stopPropagation()}
                          className="mr-3 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">📄</span>
                            <span className={`truncate text-sm font-medium ${
                              isImported ? "text-green-600" : "text-gray-900"
                            }`}>
                              {displayName}
                            </span>
                            {isImported && (
                              <span className="shrink-0 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                已导入
                              </span>
                            )}
                          </div>
                          {file.preview && (
                            <p className="mt-0.5 truncate text-xs text-gray-400 pl-6">
                              {file.preview}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
