import Link from "next/link";
import { ArrowLeft, BookOpen, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f6faf8] px-6 py-16 text-slate-900">
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
      <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl" />

      <section className="relative w-full max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-700 text-white shadow-xl shadow-emerald-200">
          <BookOpen className="h-10 w-10" />
        </div>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
          Almunji
        </p>
        <h1 className="mt-4 text-6xl font-black tracking-tight text-slate-900 sm:text-8xl">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Page not found</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
          This path is not part of the Almunji library. Return home and continue
          exploring the Quran, duas, books, and reflections.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/surahs"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
          >
            <Compass className="h-4 w-4" />
            Explore Quran
          </Link>
        </div>
      </section>
    </main>
  );
}
