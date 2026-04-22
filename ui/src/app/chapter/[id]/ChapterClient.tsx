"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { chapters, getChapter } from "@/data/chapters";
import { chapterContent } from "@/data/content";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export default function ChapterClient({ id }: { id: number }) {
  const chapter = getChapter(id);
  const content = chapterContent[id];

  const [lang, setLang] = useState<"en" | "ur">("en");

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const el = document.querySelector("[data-lang]") as HTMLElement;
      if (el) setLang((el.dataset.lang as "en" | "ur") || "en");
    });

    const el = document.querySelector("[data-lang]") as HTMLElement;
    if (el) {
      setLang((el.dataset.lang as "en" | "ur") || "en");
      observer.observe(el, {
        attributes: true,
        attributeFilter: ["data-lang"],
      });
    }

    return () => observer.disconnect();
  }, []);

  if (!chapter || !content) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Chapter not found
        </h1>
        <Link
          href="/"
          className="mt-4 inline-block text-emerald-600 hover:underline"
        >
          Back to home
        </Link>
      </div>
    );
  }

  const prevChapter = id > 1 ? getChapter(id - 1) : null;
  const nextChapter = id < chapters.length ? getChapter(id + 1) : null;

  return (
    <div>
      {/* Chapter Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
            {chapter.icon}
          </span>
          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            Chapter {chapter.id} of {chapters.length}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {chapter.title[lang]}
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          {chapter.description[lang]}
        </p>
      </div>

      {/* Language tabs */}
      <div className="mb-6 flex gap-2 border-b border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => {
            const el = document.querySelector("[data-lang]") as HTMLElement;
            if (el) el.dataset.lang = "en";
            setLang("en");
          }}
          className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
            lang === "en"
              ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400"
              : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
          }`}
        >
          English
        </button>
        <button
          onClick={() => {
            const el = document.querySelector("[data-lang]") as HTMLElement;
            if (el) el.dataset.lang = "ur";
            setLang("ur");
          }}
          className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
            lang === "ur"
              ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 dark:border-emerald-400"
              : "border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
          }`}
        >
          اردو
        </button>
      </div>

      {/* Content */}
      <MarkdownRenderer
        content={content[lang]}
        dir={lang === "ur" ? "rtl" : "ltr"}
      />

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800">
        {prevChapter ? (
          <Link
            href={`/chapter/${prevChapter.id}`}
            className="group flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-3 text-sm transition-colors hover:border-emerald-300 dark:border-zinc-700 dark:hover:border-emerald-700"
          >
            <svg
              className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <div>
              <div className="text-xs text-zinc-400">Previous</div>
              <div className="font-medium text-zinc-700 group-hover:text-emerald-700 dark:text-zinc-300">
                {prevChapter.title[lang]}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {nextChapter ? (
          <Link
            href={`/chapter/${nextChapter.id}`}
            className="group flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-3 text-sm text-right transition-colors hover:border-emerald-300 dark:border-zinc-700 dark:hover:border-emerald-700"
          >
            <div>
              <div className="text-xs text-zinc-400">Next</div>
              <div className="font-medium text-zinc-700 group-hover:text-emerald-700 dark:text-zinc-300">
                {nextChapter.title[lang]}
              </div>
            </div>
            <svg
              className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        ) : (
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm text-white transition-colors hover:bg-emerald-500"
          >
            Back to Home
          </Link>
        )}
      </div>
    </div>
  );
}
