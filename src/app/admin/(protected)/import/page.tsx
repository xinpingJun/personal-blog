"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";

interface VaultFile { name: string; path: string; preview: string; }
interface FolderGroup { folder: string; files: VaultFile[]; }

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
        const folders = new Set<string>();
        for (const f of list) {
          const parts = f.name.split("/");
          if (parts.length > 1) folders.add(parts[0]);
        }
        setExpandedFolders(folders);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const groups = useMemo(() => {
    const map = new Map<string, VaultFile[]>();
    const root: VaultFile[] = [];
    const filtered = files.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));
    for (const f of filtered) {
      const parts = f.name.split("/");
      if (parts.length > 1) {
        const folder = parts[0];
        if (!map.has(folder)) map.set(folder, []);
        map.get(folder)!.push(f);
      } else root.push(f);
    }
    const result: FolderGroup[] = [];
    if (root.length > 0) result.push({ folder: "", files: root });
    for (const [folder, folderFiles] of map) result.push({ folder, files: folderFiles });
    return result;
  }, [files, search]);

  const allKeys = useMemo(() => new Set(files.map((f) => f.path)), [files]);

  function toggleFile(path: string) { setSelected((prev) => { const n = new Set(prev); n.has(path) ? n.delete(path) : n.add(path); return n; }); }
  function toggleFolder(folderFiles: VaultFile[]) {
    const allSelected = folderFiles.every((f) => selected.has(f.path));
    setSelected((prev) => { const n = new Set(prev); for (const f of folderFiles) { allSelected ? n.delete(f.path) : n.add(f.path); } return n; });
  }
  function toggleAll() { setSelected((prev) => prev.size === allKeys.size ? new Set() : new Set(allKeys)); }
  function toggleExpand(folder: string) { setExpandedFolders((prev) => { const n = new Set(prev); n.has(folder) ? n.delete(folder) : n.add(folder); return n; }); }

  async function handleImportSelected() {
    if (selected.size === 0) return;
    setImporting(true); setMessage("");
    let success = 0, fail = 0;
    for (const filePath of Array.from(selected)) {
      try {
        const res = await fetch("/api/obsidian/import", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ filePath }),
        });
        if (res.ok) { success++; setImported((prev) => new Set(prev).add(filePath)); }
        else fail++;
      } catch { fail++; }
    }
    setMessage(`导入完成：成功 ${success} 篇${fail > 0 ? `，失败 ${fail} 篇` : ""}`);
    setSelected(new Set());
    setImporting(false);
  }

  return (
    <div>
      <h1 className="mb-2 text-xl font-medium text-stone-800" style={{ fontFamily: "'DM Serif Display', serif" }}>从 Obsidian 导入</h1>
      <p className="mb-8 text-sm text-stone-400">选择文件，批量导入为博客草稿</p>

      {message && <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}

      <div className="mb-6 flex items-center gap-3 flex-wrap">
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索文件..."
          className="cms-input flex-1 max-w-xs" />
        {!search && (
          <>
            <button onClick={toggleAll} className="cms-btn cms-btn-ghost text-xs">{selected.size === allKeys.size ? "取消全选" : "全选"}</button>
            <span className="text-xs text-stone-400">已选 {selected.size} 篇</span>
            <button onClick={handleImportSelected} disabled={importing || selected.size === 0}
              className="cms-btn cms-btn-primary text-xs">
              {importing ? `导入中 (${Array.from(imported).length}/${selected.size})...` : `导入所选 (${selected.size})`}
            </button>
          </>
        )}
      </div>

      {loading ? (
        <div className="cms-card flex items-center justify-center py-16 text-sm text-stone-400">
          <span className="mr-2 h-4 w-4 rounded-full border-2 border-stone-300 border-t-amber-600 animate-spin" />加载中...
        </div>
      ) : groups.length === 0 ? (
        <div className="cms-card py-16 text-center text-sm text-stone-400">
          {files.length === 0 ? "未找到 Obsidian 仓库" : "无匹配文件"}
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((group) => (
            <div key={group.folder || "__root__"}>
              {group.folder && (
                <div className="flex items-center gap-2 px-1 py-1.5 mb-1">
                  <button onClick={() => toggleExpand(group.folder)} className="cms-btn cms-btn-ghost p-0.5">
                    <svg className={`h-3.5 w-3.5 text-stone-400 transition-transform ${expandedFolders.has(group.folder) ? "rotate-90" : ""}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <span className="text-xs font-medium text-stone-600">{group.folder}</span>
                  <span className="text-[10px] text-stone-400">{group.files.length} 篇</span>
                  {!search && (
                    <button onClick={(e) => { e.stopPropagation(); toggleFolder(group.files); }}
                      className="ml-auto text-[10px] text-amber-600 hover:text-amber-700">
                      {group.files.every((f) => selected.has(f.path)) ? "取消全选" : "全选"}
                    </button>
                  )}
                </div>
              )}
              {(!group.folder || expandedFolders.has(group.folder)) && (
                <div className={group.folder ? "ml-5 space-y-1" : "space-y-1"}>
                  {group.files.map((file) => {
                    const isSelected = selected.has(file.path);
                    const isImported = imported.has(file.path);
                    const displayName = group.folder ? file.name.substring(group.folder.length + 1) : file.name;
                    return (
                      <div key={file.path}
                        className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 transition cursor-pointer ${
                          isImported ? "border-emerald-200 bg-emerald-50/50 opacity-60" :
                          isSelected ? "border-amber-200 bg-amber-50/50" : "border-transparent bg-white hover:border-stone-200 hover:shadow-sm"
                        }`}
                        onClick={() => !isImported && toggleFile(file.path)}>
                        <input type="checkbox" checked={isSelected} disabled={isImported}
                          onChange={() => toggleFile(file.path)} onClick={(e) => e.stopPropagation()}
                          className="h-4 w-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500 focus:ring-offset-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-medium text-stone-800">{displayName}</span>
                            {isImported && <span className="shrink-0 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600">已导入</span>}
                          </div>
                          {file.preview && <p className="mt-0.5 truncate text-[11px] text-stone-400">{file.preview}</p>}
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
