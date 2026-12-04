'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { Show } from '@clerk/nextjs';
import { Sparkles, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { useAuthUser } from '@/hooks/useAuthUser';
import { useBudgetSheet } from '@/store/useBudgetSheet';
import { useCartSheet } from '@/store/useCartSheet';
import UserInfo from './UserInfo';
import GuestButtons from './GuestButtons';
import MobileMenu, { isActiveRoute, type NavLinkItem } from './MobileMenu';

const NAV_LINKS: readonly NavLinkItem[] = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/categories', label: 'Categories' },
] as const;

const NavbarContent = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const openSheet = useBudgetSheet((state) => state.openSheet);
  const openCart = useCartSheet((state) => state.openSheet);
  const { data: dbUser } = useAuthUser();

  const cartItemsCount = dbUser?.cartItemsCount ?? 0;
  const wishlistItemsCount = dbUser?.wishlistItemsCount ?? 0;
  const isAdmin = dbUser?.role === 'ADMIN';

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-teal-500/15 bg-white/80 backdrop-blur-md transition-colors duration-300 dark:border-teal-400/10 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight transition-opacity hover:opacity-90 sm:gap-2.5 sm:text-xl"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-500/25 sm:h-9 sm:w-9">
                <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <span className="bg-linear-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent dark:from-teal-300 dark:to-teal-500">
                AI Budget
              </span>
            </Link>

            <nav
              aria-label="Main Navigation"
              className="hidden md:flex md:items-center md:gap-6"
            >
              {NAV_LINKS.map((link) => {
                const active = isActiveRoute(pathname, link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      active
                        ? 'text-teal-600 dark:text-teal-400'
                        : 'text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <Button
              onClick={openSheet}
              variant="outline"
              size="sm"
              className="group relative hidden overflow-hidden border-teal-500/30 bg-teal-500/10 text-teal-700 transition-all hover:border-teal-500/50 hover:bg-teal-500/20 hover:shadow-sm hover:shadow-teal-500/10 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20 md:inline-flex"
            >
              <Sparkles className="mr-1.5 h-4 w-4 text-teal-600 transition-transform duration-300 group-hover:rotate-12 dark:text-teal-400" />
              <span className="font-semibold">AI Planner</span>
            </Button>

            <div className="hidden md:flex">
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={`${buttonVariants({ variant: 'ghost', size: 'icon' })} relative text-slate-700 hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-200 dark:hover:bg-rose-400/10 dark:hover:text-rose-400`}
              >
                <Heart className="h-5 w-5" />
                {wishlistItemsCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white shadow-sm">
                    {wishlistItemsCount > 99 ? '99+' : wishlistItemsCount}
                  </span>
                )}
              </Link>
            </div>

            <Button
              onClick={openCart}
              variant="ghost"
              size="icon"
              aria-label="Shopping Cart"
              className="relative text-slate-700 hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[11px] font-bold text-white shadow-sm dark:bg-teal-500">
                  {cartItemsCount > 99 ? '99+' : cartItemsCount}
                </span>
              )}
            </Button>

            <AnimatedThemeToggler className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400" />

            <div className="mx-0.5 hidden h-6 w-px bg-slate-200 dark:bg-slate-800 md:block" />

            <Show when="signed-in">
              <UserInfo />
            </Show>

            <Show when="signed-out">
              <div className="hidden md:block">
                <GuestButtons />
              </div>
            </Show>

            <Button
              type="button"
              onClick={toggleMobileMenu}
              variant="ghost"
              size="icon"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              className="text-slate-700 hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        <MobileMenu
          isOpen={isMobileMenuOpen}
          navLinks={NAV_LINKS}
          pathname={pathname}
          wishlistItemsCount={wishlistItemsCount}
          isAdmin={isAdmin}
          onClose={closeMobileMenu}
          onOpenPlanner={openSheet}
        />
      </header>

      <div
        onClick={closeMobileMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-[2px] transition-[opacity,visibility] duration-300 md:hidden ${
          isMobileMenuOpen
            ? 'visible opacity-100'
            : 'pointer-events-none invisible opacity-0'
        }`}
      />
    </>
  );
};

const Navbar = () => (
  <Suspense
    fallback={
      <div
        aria-hidden="true"
        className="sticky top-0 z-50 h-16 w-full border-b border-teal-500/15 bg-white/80 backdrop-blur-md dark:border-teal-400/10 dark:bg-slate-950/80"
      />
    }
  >
    <NavbarContent />
  </Suspense>
);

export default Navbar;
