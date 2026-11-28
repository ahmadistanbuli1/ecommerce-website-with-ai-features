import { ChevronRight, Home } from "lucide-react";

export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-8 dark:bg-slate-950">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Home className="h-4 w-4" />
          <ChevronRight className="h-4 w-4" />
          <div className="h-4 w-16 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square w-full animate-pulse overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="flex flex-col justify-center space-y-6">
            <div className="flex gap-2">
              <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="space-y-3">
              <div className="h-10 w-3/4 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="h-10 w-1/2 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="h-8 w-1/4 animate-pulse rounded-lg bg-teal-100 dark:bg-teal-900/30" />

            <div className="space-y-2 border-t border-slate-200 pt-6 dark:border-slate-800">
              <div className="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="h-24 w-full animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
            <div className="h-14 w-full animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </div>
    </div>
  );
}
