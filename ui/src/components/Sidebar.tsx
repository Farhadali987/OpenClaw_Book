"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chapters } from "@/data/chapters";

interface SidebarProps {
  lang: "en" | "ur";
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ lang, open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-16 bottom-0 z-40 w-72 border-r border-zinc-200 bg-white overflow-y-auto transition-transform duration-200 dark:border-zinc-800 dark:bg-zinc-950 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="p-4">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {lang === "en" ? "Chapters" : "ابواب"}
          </h2>
          <ul className="space-y-1">
            {chapters.map((ch) => {
              const isActive = pathname === `/chapter/${ch.id}`;
              return (
                <li key={ch.id}>
                  <Link
                    href={`/chapter/${ch.id}`}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950 dark:text-emerald-400"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                        isActive
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {ch.icon}
                    </span>
                    <span
                      className="leading-tight"
                      dir={lang === "ur" ? "rtl" : "ltr"}
                    >
                      {ch.title[lang]}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
