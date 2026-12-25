"use client";

import SurahSidebar from "@/components/pages/Surah/SurahSidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useGetAllSurahQuery } from "@/redux/api/surahApi";
import { Menu, Minus, Moon, Plus, Sun } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { CSSProperties, ReactNode, useEffect, useMemo, useState } from "react";

const SurahLayout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const currentChapter = Number(pathname.split("/")[2]);
  const { data, isLoading } = useGetAllSurahQuery();
  const surahs = useMemo(() => data?.data ?? [], [data?.data]);
  const currentSurah = surahs.find((surah) => surah.chapter === currentChapter);

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [fontSize, setFontSize] = useState(17);

  useEffect(() => {
    const darkMode = localStorage.getItem("quranDarkMode") === "true";
    const savedFontSize = Number(localStorage.getItem("quranFontSize"));
    setIsDarkMode(darkMode);
    if (savedFontSize >= 14 && savedFontSize <= 24) setFontSize(savedFontSize);
    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  useEffect(() => {
    return () => document.documentElement.classList.remove("dark");
  }, []);

  const toggleDarkMode = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    localStorage.setItem("quranDarkMode", String(nextMode));
    document.documentElement.classList.toggle("dark", nextMode);
  };

  const changeFontSize = (amount: number) => {
    setFontSize((current) => {
      const nextSize = Math.min(24, Math.max(14, current + amount));
      localStorage.setItem("quranFontSize", String(nextSize));
      return nextSize;
    });
  };

  const currentIndex = surahs.findIndex((surah) => surah.chapter === currentChapter);
  const previousSurah = currentIndex > 0 ? surahs[currentIndex - 1] : undefined;
  const nextSurah = currentIndex >= 0 ? surahs[currentIndex + 1] : undefined;
  const readerStyle = { "--reader-font-size": `${fontSize}px` } as CSSProperties;

  return (
    <div
      className="flex h-dvh overflow-hidden bg-[#f5f7f2] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100"
      style={readerStyle}
    >
      <SurahSidebar
        surahs={surahs}
        isLoading={isLoading}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen((open) => !open)}
        isCollapsed={isSidebarCollapsed}
        onCollapse={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-30 border-b border-emerald-900/10 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open Surah navigation"
              >
                <Menu className="size-5" />
              </Button>
              <button onClick={() => router.push("/surahs")} className="hidden text-sm font-medium text-slate-600 hover:text-emerald-800 sm:block dark:text-slate-300">
                All Surahs
              </button>
              {currentSurah && (
                <div className="min-w-0 border-l border-slate-200 pl-3 dark:border-slate-700">
                  <p className="truncate text-sm font-semibold">{currentSurah.chapter}. {currentSurah.english}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{currentSurah.totalAyah} ayahs · {currentSurah.revelation}</p>
                </div>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
              <Button variant="ghost" size="icon" className="size-8" onClick={() => changeFontSize(-1)} disabled={fontSize <= 14} aria-label="Decrease reading font size">
                <Minus className="size-3.5" />
              </Button>
              <span className="w-7 text-center text-xs font-semibold">{fontSize}</span>
              <Button variant="ghost" size="icon" className="size-8" onClick={() => changeFontSize(1)} disabled={fontSize >= 24} aria-label="Increase reading font size">
                <Plus className="size-3.5" />
              </Button>
              <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" />
              <Button variant="ghost" size="icon" className={cn("size-8", isDarkMode && "text-amber-400")} onClick={toggleDarkMode} aria-label="Toggle reader theme">
                {isDarkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto scroll-smooth">
          {children}
        </main>

        <footer className="border-t border-emerald-900/10 bg-white/90 px-4 py-2.5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <Button
              variant="ghost"
              disabled={!previousSurah}
              onClick={() => previousSurah && router.push(`/surahs/${previousSurah.chapter}`)}
              className="min-w-0 justify-start"
            >
              <span className="truncate">← {previousSurah?.english ?? "Previous"}</span>
            </Button>
            <button onClick={() => router.push("/")} className="hidden text-xs font-medium text-slate-500 hover:text-emerald-700 sm:block">
              Almunji
            </button>
            <Button
              variant="ghost"
              disabled={!nextSurah}
              onClick={() => nextSurah && router.push(`/surahs/${nextSurah.chapter}`)}
              className="min-w-0 justify-end"
            >
              <span className="truncate">{nextSurah?.english ?? "Next"} →</span>
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SurahLayout;
