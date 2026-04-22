"use client";

import Link from "next/link";
import { chapters } from "@/data/chapters";

export default function Home() {
  // Read lang from parent data attribute
  const lang =
    typeof document !== "undefined"
      ? ((document.querySelector("[data-lang]") as HTMLElement)?.dataset
          ?.lang as "en" | "ur") || "en"
      : "en";

  return (
    <div>
      {/* Hero */}
      <div className="mb-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-600 text-3xl font-bold text-white shadow-lg">
          OC
        </div>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          OpenClaw Complete Guide
        </h1>
        <p className="mx-auto max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          A comprehensive bilingual guide (English + Urdu) to OpenClaw — the
          open-source, self-hosted personal AI agent platform.
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300">
            10 Chapters
          </span>
          <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-300">
            English + Urdu
          </span>
          <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800 dark:bg-purple-900 dark:text-purple-300">
            April 2026
          </span>
        </div>
      </div>

      {/* Chapter Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {chapters.map((ch) => (
          <Link
            key={ch.id}
            href={`/chapter/${ch.id}`}
            className="group rounded-xl border border-zinc-200 p-5 transition-all hover:border-emerald-300 hover:shadow-md dark:border-zinc-800 dark:hover:border-emerald-800"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white group-hover:bg-emerald-500">
                {ch.icon}
              </span>
              <div className="min-w-0">
                <h2 className="font-semibold text-zinc-900 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                  {ch.title.en}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {ch.description.en}
                </p>
                {ch.title.ur && (
                  <p
                    dir="rtl"
                    className="mt-1.5 text-sm text-zinc-400 dark:text-zinc-500"
                  >
                    {ch.title.ur}
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Author */}
      <div className="mt-12 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p>
          <strong className="text-zinc-700 dark:text-zinc-300">Author:</strong>{" "}
          Engineer Farhad Gul
        </p>
        <p>
          <strong className="text-zinc-700 dark:text-zinc-300">Whatsapp No :</strong>{" "}
           +92 324 8834 244
        </p>
        <p className="mt-1">April 2026 | Version 1.0</p>
      </div>
    </div> 
  );
}
