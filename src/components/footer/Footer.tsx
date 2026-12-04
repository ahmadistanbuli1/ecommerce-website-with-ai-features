import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const FOOTER_LINKS = {
  explore: [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
  ],
  account: [
    { href: '/sign-in', label: 'Sign in' },
    { href: '/sign-up', label: 'Create account' },
  ],
} as const;

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-teal-500/15 bg-white dark:border-teal-400/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8 lg:px-8 lg:py-12">
        <div className="max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-sm transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-500/20">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="bg-linear-to-r from-teal-700 to-teal-500 bg-clip-text text-lg font-bold tracking-tight text-transparent dark:from-teal-300 dark:to-teal-500">
              AI Budget
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Plan smarter, find the right products, and make every budget count.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {FOOTER_LINKS.explore.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Account">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Your account
          </h2>
          <ul className="mt-4 space-y-3">
            {FOOTER_LINKS.account.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-slate-400 lg:px-8">
          <p>
            &copy; AI Budget. All rights reserved.
          </p>
          <p>Thoughtful shopping starts with a plan.</p>
        </div>
      </div>
    </footer>
  );
}