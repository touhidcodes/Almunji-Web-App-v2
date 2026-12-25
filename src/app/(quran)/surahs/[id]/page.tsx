"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAyahsAndTafsirBySurahQuery } from "@/redux/api/ayahApi";
import { useGetAllSurahQuery } from "@/redux/api/surahApi";
import { TAyahWithTafsir } from "@/types/tafsir";
import { skipToken } from "@reduxjs/toolkit/query";
import { AlertCircle, ArrowLeft, BookOpenText, Landmark, ScrollText } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

const ReaderSkeleton = () => (
  <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    <Skeleton className="mb-8 h-64 rounded-3xl" />
    <div className="space-y-5">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-8 flex justify-between"><Skeleton className="size-10 rounded-xl" /><Skeleton className="h-5 w-24" /></div>
          <Skeleton className="ml-auto h-9 w-full" />
          <Skeleton className="mt-3 ml-auto h-9 w-4/5" />
          <Skeleton className="mt-8 h-5 w-full" />
          <Skeleton className="mt-2 h-5 w-3/4" />
        </div>
      ))}
    </div>
  </div>
);

const TafsirBlock = ({ ayah }: { ayah: TAyahWithTafsir }) => {
  const tafsir = ayah.tafsir;
  if (!tafsir) return null;

  const hasDetails = tafsir.detailBn || tafsir.detailEn;

  return (
    <section className="border-t border-amber-900/10 bg-amber-50/60 p-5 sm:p-7 dark:border-amber-100/10 dark:bg-amber-950/15">
      <div className="mb-4 flex items-center gap-2 text-amber-900 dark:text-amber-200">
        <span className="grid size-9 place-items-center rounded-xl bg-amber-100 dark:bg-amber-900/40">
          <ScrollText className="size-4.5" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em]">Tafsir</p>
          {tafsir.heading && <h3 className="mt-0.5 font-semibold">{tafsir.heading}</h3>}
        </div>
      </div>

      <div className="space-y-4 text-[length:var(--reader-font-size)] leading-8 text-slate-700 dark:text-slate-300">
        {tafsir.summaryBn && (
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">বাংলা সারসংক্ষেপ</p>
            <p>{tafsir.summaryBn}</p>
          </div>
        )}
        {tafsir.summaryEn && (
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">English summary</p>
            <p>{tafsir.summaryEn}</p>
          </div>
        )}

        {hasDetails && (
          <details className="group rounded-xl border border-amber-900/10 bg-white/80 dark:border-white/10 dark:bg-slate-900/70">
            <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-amber-900 marker:hidden dark:text-amber-200">
              <span className="inline-flex items-center gap-2">
                <span className="transition-transform group-open:rotate-90">›</span>
                Read detailed tafsir
              </span>
            </summary>
            <div className="space-y-5 border-t border-amber-900/10 px-4 py-4 dark:border-white/10">
              {tafsir.detailBn && <p>{tafsir.detailBn}</p>}
              {tafsir.detailEn && <p>{tafsir.detailEn}</p>}
            </div>
          </details>
        )}

        {(tafsir.scholar || tafsir.reference) && (
          <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-amber-900/10 pt-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            {tafsir.scholar && <span><strong className="text-slate-700 dark:text-slate-200">Scholar:</strong> {tafsir.scholar}</span>}
            {tafsir.reference && <span><strong className="text-slate-700 dark:text-slate-200">Reference:</strong> {tafsir.reference}</span>}
          </div>
        )}
      </div>
    </section>
  );
};

const QuranChapterDisplay = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const chapter = Number(params.id);
  const validChapter = Number.isInteger(chapter) && chapter > 0;

  const { data: surahListData, isLoading: isSurahListLoading, error: surahListError } = useGetAllSurahQuery();
  const surah = surahListData?.data.find((item) => item.chapter === chapter);
  const {
    data: readingData,
    isLoading: isReadingLoading,
    error: readingError,
  } = useGetAyahsAndTafsirBySurahQuery(surah?.id ?? skipToken);

  if (isSurahListLoading || (surah && isReadingLoading)) return <ReaderSkeleton />;

  if (!validChapter || surahListError || readingError || !surah) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-4">
        <div className="max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900/40 dark:bg-slate-900">
          <AlertCircle className="mx-auto mb-4 size-12 text-red-500" />
          <h1 className="text-2xl font-bold">Surah could not be loaded</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            This Surah is unavailable or the Quran server could not be reached.
          </p>
          <Button className="mt-6 rounded-xl bg-emerald-800 hover:bg-emerald-700" onClick={() => router.push("/surahs")}>
            <ArrowLeft className="mr-2 size-4" /> Back to all Surahs
          </Button>
        </div>
      </div>
    );
  }

  const ayahs = readingData?.data.ayahs ?? [];
  const totalAyahs = readingData?.data.totalAyahs ?? surah.totalAyah;

  return (
    <div className="relative isolate min-h-full overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_68%)]" />

      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-10">
        <header className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#064e3b_0%,#0f766e_55%,#164e63_100%)] px-6 py-9 text-white shadow-xl shadow-emerald-950/15 sm:px-10 sm:py-12">
          <div className="absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 size-64 rounded-full border border-white/10" />
          <div className="relative grid items-center gap-7 sm:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
                <span className="rounded-full bg-white/10 px-3 py-1.5">Surah {surah.chapter}</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">{surah.revelation}</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">{totalAyahs} ayahs</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{surah.english}</h1>
              {surah.bangla && <p className="mt-2 text-lg text-emerald-100">{surah.bangla}</p>}
            </div>
            <p className="font-arabic text-5xl leading-loose text-amber-100 sm:text-6xl" dir="rtl">{surah.arabic}</p>
          </div>
          {surah.history && (
            <div className="relative mt-7 flex gap-3 border-t border-white/15 pt-5 text-sm leading-6 text-emerald-50/90">
              <Landmark className="mt-1 size-4 shrink-0 text-amber-200" />
              <p>{surah.history}</p>
            </div>
          )}
        </header>

        {chapter !== 1 && chapter !== 9 && (
          <div className="my-7 rounded-2xl border border-emerald-900/10 bg-white/80 px-5 py-6 text-center shadow-xs backdrop-blur dark:border-white/10 dark:bg-slate-900/80">
            <p className="font-arabic text-3xl leading-loose text-emerald-900 sm:text-4xl dark:text-emerald-200" dir="rtl">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>
        )}

        {ayahs.length > 0 ? (
          <div className="space-y-5">
            {ayahs.map((ayah) => (
              <article
                key={ayah.id}
                id={`ayah-${ayah.number}`}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-slate-900"
              >
                <div className="p-5 sm:p-8">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-emerald-800 text-sm font-bold text-white shadow-sm">{ayah.number}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Ayah {surah.chapter}:{ayah.number}</span>
                  </div>

                  <p
                    className="font-arabic text-right text-slate-950 dark:text-white"
                    dir="rtl"
                    style={{ fontSize: "calc(var(--reader-font-size) + 17px)", lineHeight: 2.25 }}
                  >
                    {ayah.arabic}
                  </p>

                  <div className="mt-8 space-y-4 text-[length:var(--reader-font-size)] leading-8">
                    {ayah.transliteration && <p className="italic text-slate-500 dark:text-slate-400">{ayah.transliteration}</p>}
                    {ayah.bangla && <p className="border-l-3 border-emerald-600 pl-4 text-slate-800 dark:text-slate-200">{ayah.bangla}</p>}
                    {ayah.english && <p className="text-slate-600 dark:text-slate-300">{ayah.english}</p>}
                  </div>
                </div>
                <TafsirBlock ayah={ayah} />
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
            <BookOpenText className="mx-auto mb-4 size-12 text-slate-300 dark:text-slate-600" />
            <h2 className="font-semibold">No ayahs are available yet</h2>
            <p className="mt-1 text-sm text-slate-500">Ayahs added to your Almunji server will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuranChapterDisplay;
