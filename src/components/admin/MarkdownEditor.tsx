"use client";

import { useState, useRef, useCallback } from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}

export default function MarkdownEditor({ value, onChange, label, placeholder }: MarkdownEditorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insert = useCallback((before: string, after: string = "") => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart, end = ta.selectionEnd;
    const selected = value.substring(start, end);
    onChange(value.substring(0, start) + before + selected + after + value.substring(end));
    requestAnimationFrame(() => { ta.focus(); ta.setSelectionRange(start + before.length, start + before.length + selected.length); });
  }, [value, onChange]);

  const toolbar = [
    { label: "B", title: "加粗", action: () => insert("**", "**"), cls: "font-bold" },
    { label: "I", title: "斜体", action: () => insert("*", "*"), cls: "italic" },
    { label: "H", title: "标题", action: () => insert("### "), cls: "" },
    { label: "🔗", title: "链接", action: () => insert("[", "](url)"), cls: "" },
    { label: "🖼", title: "图片", action: () => insert("![](", ")"), cls: "" },
    { label: "☰", title: "列表", action: () => insert("- "), cls: "" },
    { label: "1.", title: "有序列表", action: () => insert("1. "), cls: "" },
    { label: "❝", title: "引用", action: () => insert("> "), cls: "" },
    { label: "◈", title: "代码块", action: () => insert("```\n", "\n```"), cls: "" },
  ];

  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs font-medium text-stone-600">{label}</span>
        <button type="button" onClick={() => setShowPreview(!showPreview)}
          className="text-[11px] text-amber-600 hover:text-amber-700">
          {showPreview ? "编辑" : "预览"}
        </button>
      </div>
      <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
        <div className="flex flex-wrap gap-px border-b border-stone-100 bg-stone-50 px-2 py-1">
          {toolbar.map((btn) => (
            <button key={btn.label} type="button" title={btn.title}
              onMouseDown={(e) => { e.preventDefault(); btn.action(); }}
              className={`rounded px-2 py-1 text-xs text-stone-500 transition hover:bg-stone-200 hover:text-stone-700 ${btn.cls}`}>
              {btn.label}
            </button>
          ))}
        </div>
        {showPreview ? (
          <div className="min-h-[200px] p-4 text-sm text-stone-700 leading-relaxed">
            <SimplePreview markdown={value} />
          </div>
        ) : (
          <textarea ref={textareaRef} value={value} onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder} rows={12}
            className="w-full resize-y border-0 bg-white px-4 py-3 text-sm text-stone-700 outline-none focus:ring-0 placeholder:text-stone-300 font-mono" />
        )}
      </div>
    </label>
  );
}

function SimplePreview({ markdown }: { markdown: string }) {
  const html = markdown
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-stone-100 rounded-lg p-3 overflow-x-auto text-xs my-2"><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="bg-stone-100 rounded px-1 text-amber-700 text-xs">$1</code>')
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-lg my-2 max-w-full" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-amber-600 underline">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-3 border-stone-300 pl-3 italic my-2 text-stone-500">$1</blockquote>')
    .replace(/^### (.+)$/gm, "<h3 class='text-base font-bold mt-4 mb-1'>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2 class='text-lg font-bold mt-5 mb-2'>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1 class='text-xl font-bold mt-5 mb-2'>$1</h1>")
    .replace(/^---$/gm, "<hr class='my-4 border-stone-200' />")
    .replace(/^- (.+)$/gm, "<li class='ml-4 list-disc text-sm'>$1</li>")
    .replace(/^\d+\. (.+)$/gm, "<li class='ml-4 list-decimal text-sm'>$1</li>")
    .replace(/\n\n/g, "</p><p class='mb-2'>").replace(/\n/g, "<br />");
  return <div dangerouslySetInnerHTML={{ __html: `<p class='mb-2'>${html}</p>` }} />;
}
