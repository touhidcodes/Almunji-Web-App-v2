"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useGetChapterVersesQuery } from "@/redux/api/quranApi";
import { useGetAyahsAndTafsirBySurahQuery } from "@/redux/api/ayahApi";
import { TAyahWithTafsir } from "@/types/tafsir";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import Navbar from "@/components/shared/Navbar/Navbar";

// Full Surah Skeleton Loading Component
const SurahPageSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      {/* BG dotted */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#d7dae0_1.5px,transparent_1px)] [bg-size:16px_16px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-teal-600 opacity-20 blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header Skeleton */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 text-white shadow-xl rounded-b-3xl p-6 md:p-8 mb-8 animate-pulse">
          <div className="text-center space-y-4">
            <div className="h-14 w-48 bg-white/20 rounded-2xl mx-auto mb-2" />
            <div className="h-7 w-36 bg-white/20 rounded-lg mx-auto" />
            <div className="flex justify-center gap-3">
              <div className="h-5 w-24 bg-white/15 rounded-full" />
              <div className="h-5 w-20 bg-white/15 rounded-full" />
            </div>
          </div>
        </div>

        {/* Bismillah Skeleton */}
        <div className="h-10 w-72 bg-emerald-200/50 rounded-full mx-auto mb-6 animate-pulse" />

        {/* Ayah Card Skeletons */}
        <div className="space-y-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4 animate-pulse"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-xl bg-emerald-100" />
                  <Skeleton className="w-20 h-5" />
                </div>
                <Skeleton className="w-9 h-9 rounded-lg" />
              </div>
              <Skeleton className="h-9 w-full ml-auto rounded-lg" />
              <Skeleton className="h-9 w-4/5 ml-auto rounded-lg" />
              <div className="p-4 rounded-xl bg-slate-50 border-l-4 border-emerald-500 space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <div className="pt-4 border-t border-gray-100">
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const QuranChapterDisplay: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const surahId = parseInt(params.id as string);
  
  // Fetch data from Quran API (for basic surah info)
  const { data: quranData, isLoading: quranLoading } = useGetChapterVersesQuery(surahId);
  
  // Fetch ayahs with tafsir from server API
  const { data: ayahsData, isLoading: ayahsLoading, error } = useGetAyahsAndTafsirBySurahQuery(surahId.toString());
  
  const isLoading = quranLoading || ayahsLoading;
  
  const allAyahs = ayahsData?.data || [];
  
  const surahName = quranData?.surahName || allAyahs[0]?.surah?.english || "Surah";
  const surahNameArabic = quranData?.surahNameArabic || allAyahs[0]?.surah?.arabic || "";
  const surahNameTranslation = quranData?.surahNameTranslation || allAyahs[0]?.surah?.bangla || "";
  const revelationPlace = quranData?.revelationPlace || "Mecca";
  const totalAyah = quranData?.totalAyah || allAyahs.length;
  
  // Handle empty data state
  if (!isLoading && !quranData && !ayahsData) {
    return (
      <div className="min-h-screen relative">
        <Navbar />
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#d7dae0_1.5px,transparent_1px)] [bg-size:16px_16px]">
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-teal-600 opacity-20 blur-[100px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Failed to Load Surah</h2>
          <p className="text-gray-600 mb-6">Please try again later</p>
          <button
            onClick={() => router.push("/surahs")}
            className="px-6 py-2.5 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors"
          >
            Back to Surahs
          </button>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen relative">
        <Navbar />
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#d7dae0_1.5px,transparent_1px)] [bg-size:16px_16px]">
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-teal-600 opacity-20 blur-[100px]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600 mb-6">An error occurred while loading the surah. Please try again.</p>
          <button
            onClick={() => router.push("/surahs")}
            className="px-6 py-2.5 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors"
          >
            Back to Surahs
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative min-h-screen pb-20">
      <Navbar />
      {/* BG dotted */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#d7dae0_1.5px,transparent_1px)] [bg-size:16px_16px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-teal-600 opacity-20 blur-[100px]"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header Surah Banner Card */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 text-white shadow-xl rounded-b-3xl p-6 md:p-8 mb-8">
          <div className="text-center space-y-2">
            <div className="text-5xl md:text-6xl font-arabic mb-3 drop-shadow-md text-amber-200">
              {surahNameArabic}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">{surahName}</h1>
            <div className="flex items-center justify-center gap-2 flex-wrap text-sm text-emerald-100/90 pt-1">
              <span>{surahNameTranslation}</span>
              <span>•</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-wider">
                {revelationPlace}
              </span>
              <span>•</span>
              <span>{totalAyah} Verses</span>
            </div>
          </div>
        </div>
        
        {/* Bismillah Header */}
        {surahId !== 1 && surahId !== 9 && (
          <div className="max-w-4xl mx-auto px-4 py-4 mb-8">
            <div className="text-center text-3xl md:text-4xl font-arabic text-emerald-700 dark:text-emerald-400 drop-shadow-sm py-6 bg-white/80 dark:bg-gray-900/70 backdrop-blur-xs rounded-2xl border border-emerald-100 dark:border-emerald-900/50 shadow-2xs">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </div>
          </div>
        )}
        
        {/* Ayahs Display */}
        <div className="space-y-6">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <SurahPageSkeleton key={index} />
            ))
          ) : allAyahs.length > 0 ? (
            allAyahs.map((ayah: TAyahWithTafsir, index: number) => (
              <div
                key={ayah.id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                {/* Verse Header */}
                <div className="p-6 border-b border-gray-100 dark:border-gray-800">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md">
                        {ayah.number}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                          Ayah {ayah.number}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Arabic Text */}
                  <div
                    className="text-right mb-6 font-arabic leading-loose text-gray-900 dark:text-gray-100 select-text"
                    style={{ fontSize: "18px", lineHeight: "2.2" }}
                  >
                    {ayah.arabic}
                  </div>
                  
                  {/* Transliteration (if available) */}
                  {ayah.transliteration && (
                    <div className="text-left mb-4 leading-relaxed text-gray-600 dark:text-gray-400 italic text-sm bg-gray-50 dark:bg-gray-800/50 p-3 rounded-xl">
                      {ayah.transliteration}
                    </div>
                  )}
                  
                  {/* Bengali Translation */}
                  {ayah.bangla && (
                    <div
                      className="text-left mb-4 leading-relaxed text-gray-800 dark:text-gray-200 border-l-4 border-emerald-500 pl-4 py-2 bg-emerald-50/60 dark:bg-emerald-950/20 rounded-r-xl"
                      style={{ fontSize: "16px" }}
                    >
                      {ayah.bangla}
                    </div>
                  )}
                  
                  {/* English Translation */}
                  {ayah.english && (
                    <div
                      className="text-left leading-relaxed text-gray-600 dark:text-gray-400 italic pl-4"
                      style={{ fontSize: "14px" }}
                    >
                      {ayah.english}
                    </div>
                  )}
                </div>
                
                {/* Tafsir Section */}
                {ayah.tafsir && (
                  <div className="bg-gradient-to-br from-amber-50 to-emerald-50/30 dark:from-amber-950/20 dark:to-emerald-950/10 border-t border-gray-100 dark:border-gray-800 p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span className="text-sm font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                        Tafsir
                      </span>
                    </div>
                    
                    {ayah.tafsir.heading && (
                      <h4 className="text-lg font-bold text-emerald-800 dark:text-emerald-300 mb-2">
                        {ayah.tafsir.heading}
                      </h4>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      {ayah.tafsir.summaryBn && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                            সারসংগ্রহ
                          </p>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            {ayah.tafsir.summaryBn}
                          </p>
                        </div>
                      )}
                      
                      {ayah.tafsir.summaryEn && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                            Summary
                          </p>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed italic">
                            {ayah.tafsir.summaryEn}
                          </p>
                        </div>
                      )}
                      
                      {ayah.tafsir.detailBn && (
                        <div className="mb-3 p-3 bg-white dark:bg-gray-900 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                            বিস্তারিত
                          </p>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            {ayah.tafsir.detailBn}
                          </p>
                        </div>
                      )}
                      
                      {ayah.tafsir.detailEn && (
                        <div className="mb-3 p-3 bg-white dark:bg-gray-900 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                            Details
                          </p>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed italic">
                            {ayah.tafsir.detailEn}
                          </p>
                        </div>
                      )}
                      
                      {ayah.tafsir.scholar && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                          <span className="font-semibold">Scholar:</span> {ayah.tafsir.scholar}
                        </p>
                      )}
                      
                      {ayah.tafsir.reference && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          <span className="font-semibold">Reference:</span> {ayah.tafsir.reference}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm">
              <div className="text-gray-400 mb-2">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <p className="text-gray-600 font-medium">
                No ayah data available for this surah
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuranChapterDisplay;
