"use client";

import Navbar from "@/components/shared/Navbar/Navbar";
import { Input } from "@/components/ui/input";
import { useGetAllSurahQuery } from "@/redux/api/surahApi";
import { TSurah } from "@/types/surah";
import { ArrowUpRight, BookOpenText, MapPin, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type RevelationFilter = "all" | "meccan" | "medinan";

const revelationKind = (value: string): Exclude<RevelationFilter, "all"> =>
  value.toLowerCase().startsWith("mec") ? "meccan" : "medinan";

const SurahCard = ({ surah }: { surah: TSurah }) => (
  <Link
    href={`/surahs/${surah.chapter}`}
    className="group relative overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-700/30 hover:shadow-xl hover:shadow-emerald-950/8"
  >
    <div className="absolute -right-12 -top-12 size-32 rounded-full bg-emerald-100/60 transition-transform duration-500 group-hover:scale-125" />
    <div className="relative flex items-start gap-4">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-50 font-bold text-emerald-800 ring-1 ring-emerald-800/10 transition group-hover:bg-emerald-800 group-hover:text-white">
        {surah.chapter}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="truncate text-lg font-bold text-slate-900 transition group-hover:text-emerald-800">{surah.english}</h2>
            {surah.bangla && <p className="mt-0.5 truncate text-sm text-slate-500">{surah.bangla}</p>}
          </div>
          <ArrowUpRight className="size-4 shrink-0 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-700" />
        </div>
        <p className="mt-5 text-right font-arabic text-3xl leading-loose text-slate-800" dir="rtl">{surah.arabic}</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
          <span>{surah.totalAyah} ayahs</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1">
            <MapPin className="size-3" /> {surah.revelation}
          </span>
        </div>
      </div>
    </div>
  </Link>
);

const SurahsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<RevelationFilter>("all");
  const { data, isLoading, error, refetch } = useGetAllSurahQuery();

  const surahs = useMemo(() => data?.data ?? [], [data?.data]);
  const filteredSurahs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return surahs.filter((surah) => {
      const matchesQuery =
        !query ||
        surah.english.toLowerCase().includes(query) ||
        surah.arabic.includes(searchQuery.trim()) ||
        surah.bangla?.toLowerCase().includes(query) ||
        String(surah.chapter) === query;
      const matchesRevelation = filter === "all" || revelationKind(surah.revelation) === filter;
      return matchesQuery && matchesRevelation;
    });
  }, [filter, searchQuery, surahs]);

  const counts = useMemo(
    () => ({
      all: surahs.length,
      meccan: surahs.filter((surah) => revelationKind(surah.revelation) === "meccan").length,
      medinan: surahs.filter((surah) => revelationKind(surah.revelation) === "medinan").length,
    }),
    [surahs],
  );

  return (
    <div className="min-h-screen bg-[#f7f8f4]">
      <Navbar />

      <section className="relative isolate overflow-hidden bg-[#073f35] text-white">
        <div className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute left-1/2 top-0 -z-10 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
            <BookOpenText className="size-4" /> Read · Reflect · Understand
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            The Noble Quran with translation and tafsir
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-emerald-100/80 sm:text-lg">
            Explore every Surah using Quran text and commentary served directly by Almunji.
          </p>

          <div className="relative mx-auto mt-8 max-w-xl">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by Surah name, Arabic, Bangla, or number"
              className="h-14 rounded-2xl border-white/15 bg-white pl-12 pr-12 text-base text-slate-900 shadow-2xl placeholder:text-slate-400 focus-visible:ring-emerald-300"
            />
            {searchQuery && (
              <button aria-label="Clear search" onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                <X className="size-5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {(["all", "meccan", "medinan"] as const).map((value) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
                  filter === value
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "border border-emerald-950/10 bg-white text-slate-600 hover:border-emerald-700/30 hover:text-emerald-800"
                }`}
              >
                {value === "all" ? "All Surahs" : value} <span className="ml-1 opacity-65">{counts[value]}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-500">
            Showing <strong className="text-slate-800">{filteredSurahs.length}</strong> of {surahs.length} Surahs
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="h-52 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-white px-6 py-16 text-center">
            <p className="font-semibold text-red-700">The Surah list could not be loaded.</p>
            <p className="mt-2 text-sm text-slate-500">Please check the Almunji server connection and try again.</p>
            <button onClick={() => refetch()} className="mt-5 rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">Try again</button>
          </div>
        ) : filteredSurahs.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSurahs.map((surah) => <SurahCard key={surah.id} surah={surah} />)}
          </div>
        ) : (
          <div className="rounded-3xl border border-emerald-950/10 bg-white px-6 py-16 text-center">
            <Search className="mx-auto mb-4 size-12 text-slate-300" />
            <h2 className="text-lg font-semibold">No Surahs found</h2>
            <p className="mt-1 text-sm text-slate-500">Try another name, number, or revelation filter.</p>
            <button onClick={() => { setSearchQuery(""); setFilter("all"); }} className="mt-5 text-sm font-semibold text-emerald-700 hover:text-emerald-900">Clear filters</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default SurahsPage;
