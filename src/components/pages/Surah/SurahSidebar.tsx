"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { TSurah } from "@/types/surah";
import { BookOpenText, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type SurahSidebarProps = {
  surahs: TSurah[];
  isLoading: boolean;
  isOpen: boolean;
  isCollapsed: boolean;
  onToggle: () => void;
  onCollapse: () => void;
};

const SurahSidebar = ({
  surahs,
  isLoading,
  isOpen,
  isCollapsed,
  onToggle,
  onCollapse,
}: SurahSidebarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const currentChapter = Number(pathname.split("/")[2]);

  const filteredSurahs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return surahs;

    return surahs.filter(
      (surah) =>
        surah.english.toLowerCase().includes(query) ||
        surah.arabic.includes(searchQuery.trim()) ||
        surah.bangla?.toLowerCase().includes(query) ||
        String(surah.chapter) === query,
    );
  }, [searchQuery, surahs]);

  const openSurah = (chapter: number) => {
    router.push(`/surahs/${chapter}`);
    if (window.innerWidth < 1024) onToggle();
  };

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close Surah navigation"
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-xs lg:hidden"
          onClick={onToggle}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-emerald-900/10 bg-[#fbfdf9] shadow-2xl transition-all duration-300 lg:sticky lg:z-20 lg:shadow-none dark:border-white/10 dark:bg-slate-950",
          isCollapsed ? "w-20" : "w-80",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="border-b border-emerald-900/10 p-4 dark:border-white/10">
          <div className={cn("flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
            {!isCollapsed && (
              <button onClick={() => router.push("/surahs")} className="flex items-center gap-3 text-left">
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-800 text-white shadow-sm">
                  <BookOpenText className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-slate-900 dark:text-white">The Noble Quran</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">{surahs.length || 114} Surahs</span>
                </span>
              </button>
            )}
            <Button variant="ghost" size="icon" onClick={onCollapse} aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
              {isCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
            </Button>
          </div>

          {!isCollapsed && (
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search name or number"
                className="h-10 rounded-xl border-emerald-900/10 bg-white pl-9 dark:bg-slate-900"
              />
            </div>
          )}
        </div>

        <ScrollArea className="flex-1">
          <div className={cn("space-y-1.5 p-3", isCollapsed && "px-2")}>
            {isLoading
              ? Array.from({ length: 10 }).map((_, index) => (
                  <div key={index} className="h-16 animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800" />
                ))
              : filteredSurahs.map((surah) => {
                  const active = surah.chapter === currentChapter;
                  return (
                    <button
                      key={surah.id}
                      onClick={() => openSurah(surah.chapter)}
                      title={surah.english}
                      className={cn(
                        "group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition",
                        active
                          ? "border-emerald-700/20 bg-emerald-800 text-white shadow-sm"
                          : "border-transparent text-slate-700 hover:border-emerald-800/10 hover:bg-emerald-50 dark:text-slate-200 dark:hover:bg-emerald-950/40",
                        isCollapsed && "justify-center px-2",
                      )}
                    >
                      <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg text-sm font-bold", active ? "bg-white/15" : "bg-white shadow-xs dark:bg-slate-900")}>
                        {surah.chapter}
                      </span>
                      {!isCollapsed && (
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-semibold">{surah.english}</span>
                            <span className="font-arabic text-lg" dir="rtl">{surah.arabic}</span>
                          </span>
                          <span className={cn("mt-0.5 block text-xs", active ? "text-emerald-100" : "text-slate-500 dark:text-slate-400")}>
                            {surah.totalAyah} ayahs · {surah.revelation}
                          </span>
                        </span>
                      )}
                    </button>
                  );
                })}

            {!isLoading && filteredSurahs.length === 0 && !isCollapsed && (
              <p className="px-3 py-10 text-center text-sm text-slate-500">No Surahs match your search.</p>
            )}
          </div>
        </ScrollArea>
      </aside>
    </>
  );
};

export default SurahSidebar;
