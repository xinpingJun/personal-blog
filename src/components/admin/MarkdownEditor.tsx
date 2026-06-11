"use client";

import { useState, useRef, useCallback } from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
}

export default function MarkdownEditor({
  value,
  onChange,
  label,
  placeholder,
}: MarkdownEditorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insert = useCallback(
    (before: string, after: string = "") => {
      const ta = textareaRef.current;
      if (!ta) return;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = value.substring(start, end);
      const newText =
        value.substring(0, start) + before + selected + after + value.substring(end);
      onChange(newText);
      // Restore cursor after React re-render
      requestAnimationFrame(() => {
        ta.focus();
        ta.setSelectionRange(start + before.length, start + before.length + selected.length);
      });
    },
    [value, onChange]
  );

  const toolbar = [
    {
      label: "B",
      title: "加粗",
      action: () => insert("**", "**"),
      className: "font-bold",
    },
    {
      label: "I",
      title: "斜体",
      action: () => insert("*", "*"),
      className: "italic",
    },
    { label: "H", title: "标题", action: () => insert("### ") },
    { label: "链接", title: "插入链接", action: () => insert("[", "](url)") },
    { label: "图片", title: "插入图片", action: () => insert("![](", ")") },
    { label: "列表", title: "无序列表", action: () => insert("- ") },
    { label: "序号", title: "有序列表", action: () => insert("1. ") },
    { label: "引用", title: "引用", action: () => insert("> ") },
    {
      label: "</>",
      title: "代码块",
      action: () => insert("```\n", "\n```"),
    },
    { label: "—", title: "分割线", action: () => insert("\n---\n") },
  ];

  return (
    <label className="block">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className="text-xs text-purple-600 hover:text-purple-500"
        >
          {showPreview ? "编辑" : "预览"}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-0.5 border-b border-gray-200 bg-gray-50 px-2 py-1.5">
          {toolbar.map((btn) => (
            <button
              key={btn.label}
              type="button"
              title={btn.title}
              onMouseDown={(e) => {
                e.preventDefault();
                btn.action();
              }}
              className={`rounded-md px-2 py-1 text-xs text-gray-600 transition hover:bg-gray-200 ${btn.className || ""}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {showPreview ? (
          <div className="prose prose-sm max-w-none min-h-[200px] p-4">
            <SimplePreview markdown={value} />
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={12}
            className="w-full resize-y border-0 bg-white px-4 py-3 text-sm outline-none focus:ring-0"
          />
        )}
      </div>
    </label>
  );
}

/** Simple inline Markdown → HTML preview (no deps, zero-weight) */
function SimplePreview({ markdown }: { markdown: string }) {
  const html = markdown
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Code blocks (```...```)
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre class="bg-gray-100 rounded-lg p-3 overflow-x-auto text-sm my-2"><code>$2</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 rounded px-1 text-pink-600 text-sm">$1</code>')
    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-lg my-2 max-w-full" />')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-purple-600 underline">$1</a>')
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    // Italic
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 italic my-2">$1</blockquote>')
    // Headings
    .replace(/^### (.+)$/gm, "<h3 class='text-lg font-bold mt-4 mb-1'>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2 class='text-xl font-bold mt-5 mb-2'>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1 class='text-2xl font-bold mt-5 mb-2'>$1</h1>")
    // Horizontal rule
    .replace(/^---$/gm, "<hr class='my-4 border-gray-300' />")
    // Unordered lists
    .replace(/^- (.+)$/gm, "<li class='ml-4 list-disc'>$1</li>")
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, "<li class='ml-4 list-decimal'>$1</li>")
    // Paragraphs (double newlines)
    .replace(/\n\n/g, "</p><p class='mb-3 leading-relaxed'>")
    // Single newlines within paragraphs
    .replace(/\n/g, "<br />");

  return (
    <div
      className="leading-relaxed text-gray-700"
      dangerouslySetInnerHTML={{
        __html: `<p class='mb-3 leading-relaxed'>${html}</p>`,
      }}
    />
  );
}
