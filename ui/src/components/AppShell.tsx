"use client";

import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950" data-lang={lang}>
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "en" ? "ur" : "en"))}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
      />
      <Sidebar
        lang={lang}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="pt-16 lg:pl-72">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
