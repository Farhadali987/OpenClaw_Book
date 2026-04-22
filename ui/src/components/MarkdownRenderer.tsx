"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
  dir?: "ltr" | "rtl";
}

export default function MarkdownRenderer({
  content,
  dir = "ltr",
}: MarkdownRendererProps) {
  return (
    <div dir={dir} className={`prose-container ${dir === "rtl" ? "rtl" : ""}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h3: ({ children }) => (
            <h3 className="mt-8 mb-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mt-6 mb-3 text-lg font-semibold text-zinc-800 dark:text-zinc-200">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mb-4 leading-7 text-zinc-700 dark:text-zinc-300">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 ml-4 list-disc space-y-2 text-zinc-700 dark:text-zinc-300">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 ml-4 list-decimal space-y-2 text-zinc-700 dark:text-zinc-300">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              {children}
            </strong>
          ),
          code: ({ className, children }) => {
            const isBlock = className?.includes("language-");
            if (isBlock || String(children).includes("\n")) {
              return (
                <code className="block overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-emerald-400 dark:bg-zinc-900">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm text-emerald-700 dark:bg-zinc-800 dark:text-emerald-400">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="mb-4 overflow-x-auto rounded-lg bg-zinc-900 text-sm">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="mb-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
              <table className="w-full text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-zinc-50 dark:bg-zinc-800">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-2.5 text-left font-semibold text-zinc-900 dark:text-zinc-100">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-t border-zinc-200 px-4 py-2.5 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
              {children}
            </td>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mb-4 border-l-4 border-emerald-500 bg-emerald-50 py-2 pl-4 text-zinc-700 dark:bg-emerald-950/30 dark:text-zinc-300">
              {children}
            </blockquote>
          ),
          hr: () => (
            <hr className="my-8 border-zinc-200 dark:border-zinc-800" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
