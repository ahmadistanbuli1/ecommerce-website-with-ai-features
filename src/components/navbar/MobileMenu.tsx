'use client';

import Link from 'next/link';
import { Show } from '@clerk/nextjs';
import { Sparkles, Heart, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import GuestButtons from './GuestButtons';

export interface NavLinkItem {
  readonly href: string;
  readonly label: string;
}

export const isActiveRoute = (pathname: string, href: string) =>
  href === '/'
    ? pathname === '/'
    : pathname === href || pathname.startsWith(`${href}/`);

interface MobileMenuProps {
  isOpen: boolean;
  navLinks: readonly NavLinkItem[];
  pathname: string;
  wishlistItemsCount: number;
  isAdmin: boolean;
  onClose: () => void;
  onOpenPlanner: () => void;
}

const MobileMenu = ({
  isOpen,
  navLinks,
  pathname,
  wishlistItemsCount,
  isAdmin,
  onClose,
  onOpenPlanner,
}: MobileMenuProps) => {
  const handleOpenPlanner = () => {
    onClose();
    onOpenPlanner();
  };

  return (
    <div
      id="mobile-nav-menu"
      aria-hidden={!isOpen}
      className={`absolute inset-x-0 top-full grid overflow-hidden border-b border-teal-500/15 bg-white/95 shadow-xl shadow-slate-900/10 backdrop-blur-md transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out dark:border-teal-400/10 dark:bg-slate-950/95 dark:shadow-black/40 md:hidden ${
        isOpen
          ? 'visible grid-rows-[1fr] opacity-100'
          : 'pointer-events-none invisible grid-rows-[0fr] opacity-0'
      }`}
    >
      {/* min-h-0 ضرورية ليسمح CSS Grid بتقليص المحتوى إلى 0px بسلاسة */}
      <div className="min-h-0 overflow-hidden">
        {/* max-h-[calc(100dvh-4rem)] تضمن إمكانية التمرير داخل القائمة في الشاشات الأفقية القصيرة */}
        <div className="mx-auto flex max-h-[calc(100dvh-4rem)] w-full max-w-7xl flex-col gap-4 overflow-y-auto px-4 py-4 sm:px-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActiveRoute(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-teal-500/10 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-teal-400'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="h-px w-full bg-slate-200/80 dark:bg-slate-800" />

          <div className="flex flex-col gap-2">
            <Button
              onClick={handleOpenPlanner}
              variant="outline"
              className="group w-full justify-center border-teal-500/30 bg-teal-500/10 text-teal-700 hover:border-teal-500/50 hover:bg-teal-500/20 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20"
            >
              <Sparkles className="mr-2 h-4 w-4 text-teal-600 transition-transform duration-300 group-hover:rotate-12 dark:text-teal-400" />
              <span className="font-semibold">AI Planner</span>
            </Button>

            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-200 dark:hover:bg-rose-400/10 dark:hover:text-rose-400"
            >
              <span className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-rose-500" />
                <span>Wishlist</span>
              </span>
              {wishlistItemsCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-bold text-white">
                  {wishlistItemsCount > 99 ? '99+' : wishlistItemsCount}
                </span>
              )}
            </Link>

            {isAdmin && (
              <Link
                href="/dashboard"
                onClick={onClose}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-500/10 dark:text-teal-300 dark:hover:bg-teal-400/10"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </div>

          <Show when="signed-out">
            <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
              <GuestButtons fullWidth onNavigate={onClose} />
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
