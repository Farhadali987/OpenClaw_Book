"use client";

import Link from "next/link";

interface HeaderProps {
  lang: "en" | "ur";
  onToggleLang: () => void;
  onToggleSidebar: () => void;
}

export default function Header({
  lang,
  onToggleLang,
  onToggleSidebar,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
          aria-label="Toggle sidebar"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">
            OC
          </div>
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            OpenClaw
            <span className="ml-1.5 text-sm font-normal text-zinc-500 dark:text-zinc-400">
              Guide
            </span>
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        {/* Language toggle */}
        <button
          onClick={onToggleLang}
          className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {lang === "en" ? (
            <>
              <span className="text-base">EN</span>
              <span className="text-zinc-400">|</span>
              <span className="text-base text-zinc-400">UR</span>
            </>
          ) : (
            <>
              <span className="text-base text-zinc-400">EN</span>
              <span className="text-zinc-400">|</span>
              <span className="text-base">UR</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
