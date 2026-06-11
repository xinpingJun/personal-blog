import React from "react";

/** Simple server-compatible Markdown → HTML renderer */
export function MarkdownContent({ content }: { content: string }) {
  const html = content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
      const langClass = lang ? ` class="language-${lang}"` : "";
      return `</p><pre class="overflow-x-auto rounded-xl bg-gray-100 p-4 text-sm dark:bg-gray-800"><code${langClass}>${code.trim()}</code></pre><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">`;
    })
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-pink-600 dark:bg-gray-800 dark:text-pink-400">$1</code>')
    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="my-6 rounded-xl" />')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-purple-600 underline hover:text-purple-500 dark:text-purple-400">$1</a>')
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    // Italic
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    // Blockquotes
    .replace(/^> (.+)$/gm, '</p><blockquote class="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4 dark:border-gray-600 dark:text-gray-400">$1</blockquote><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    // Headings
    .replace(/^### (.+)$/gm, '</p><h3 class="text-xl font-bold mt-8 mb-3">$1</h3><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    .replace(/^## (.+)$/gm, '</p><h2 class="text-2xl font-bold mt-10 mb-4">$1</h2><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    .replace(/^# (.+)$/gm, '</p><h1 class="text-3xl font-bold mt-10 mb-4">$1</h1><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    // Horizontal rule
    .replace(/^---$/gm, '</p><hr class="my-8 border-gray-300 dark:border-gray-600" /><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    // Unordered lists
    .replace(/^- (.+)$/gm, '</p><ul class="list-disc pl-6 mb-4 space-y-1"><li class="text-gray-700 dark:text-gray-300">$1</li></ul><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '</p><ol class="list-decimal pl-6 mb-4 space-y-1"><li class="text-gray-700 dark:text-gray-300">$1</li></ol><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">')
    .trim();

  return (
    <div
      className="markdown-body"
      dangerouslySetInnerHTML={{
        __html: `<p class="mb-4 leading-8 text-gray-700 dark:text-gray-300">${html}</p>`,
      }}
    />
  );
}
