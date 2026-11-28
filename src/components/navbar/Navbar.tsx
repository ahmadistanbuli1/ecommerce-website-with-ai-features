// "use client";

// import Link from "next/link";
// import { Show } from "@clerk/nextjs";
// import { Sparkles, ShoppingBag } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
// import { useAuthUser } from "@/hooks/useAuthUser";
// import UserInfo from "./UserInfo";
// import GuestButtons from "./GuestButtons";
// import { useBudgetSheet } from "@/store/useBudgetSheet";
// import { useCartSheet } from "@/store/useCartSheet";

// const NAV_LINKS = [
//   { href: "/", label: "Home" },
//   { href: "/products", label: "Products" },
//   { href: "/categories", label: "Categories" },
// ] as const;

// const Navbar = () => {
//   const openSheet = useBudgetSheet((state) => state.openSheet);
//   const { data: dbUser } = useAuthUser();
//   const openCart = useCartSheet((state) => state.openSheet);

//   const cartItemsCount = dbUser?.cartItemsCount ?? 0;

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-teal-500/15 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-teal-400/10 dark:bg-slate-950/75">
//       <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center gap-8">
//           <Link
//             href="/"
//             className="flex items-center gap-2.5 text-xl font-bold tracking-tight transition-opacity hover:opacity-90"
//           >
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-500/25">
//               <Sparkles className="h-5 w-5" />
//             </div>
//             <span className="bg-linear-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent dark:from-teal-300 dark:to-teal-500">
//               AI Budget
//             </span>
//           </Link>

//           <nav className="hidden md:flex md:items-center md:gap-6">
//             {NAV_LINKS.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
//               >
//                 {link.label}
//               </Link>
//             ))}
//           </nav>
//         </div>

//         <div className="flex items-center gap-2.5 sm:gap-3">
//           <Button
//             onClick={openSheet}
//             variant="outline"
//             size="sm"
//             className="group relative overflow-hidden border-teal-500/30 bg-teal-500/10 text-teal-700 transition-all hover:border-teal-500/50 hover:bg-teal-500/20 hover:shadow-sm hover:shadow-teal-500/10 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20"
//           >
//             <Sparkles className="mr-1.5 h-4 w-4 text-teal-600 transition-transform duration-300 group-hover:rotate-12 dark:text-teal-400" />
//             <span className="font-semibold">AI Planner</span>
//           </Button>

//           <Button
//             onClick={openCart}
//             variant="ghost"
//             size="icon"
//             aria-label="Shopping Cart"
//             className="relative text-slate-700 hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400"
//           >
//             <ShoppingBag className="h-5 w-5" />
//             {cartItemsCount > 0 && (
//               <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[11px] font-bold text-white shadow-sm dark:bg-teal-500">
//                 {cartItemsCount}
//               </span>
//             )}
//           </Button>

//           <AnimatedThemeToggler className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400" />

//           <div className="mx-0.5 hidden h-6 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

//           <Show when="signed-in">
//             <UserInfo />
//           </Show>

//           <Show when="signed-out">
//             <GuestButtons />
//           </Show>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

'use client';

import Link from 'next/link';
import { Show } from '@clerk/nextjs';
import { Sparkles, ShoppingBag, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { useAuthUser } from '@/hooks/useAuthUser';
import UserInfo from './UserInfo';
import GuestButtons from './GuestButtons';
import { useBudgetSheet } from '@/store/useBudgetSheet';
import { useCartSheet } from '@/store/useCartSheet';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/categories', label: 'Categories' },
] as const;

const Navbar = () => {
  const openSheet = useBudgetSheet((state) => state.openSheet);
  const { data: dbUser } = useAuthUser();
  const openCart = useCartSheet((state) => state.openSheet);

  const cartItemsCount = dbUser?.cartItemsCount ?? 0;
  const wishlistItemsCount = dbUser?.wishlistItemsCount ?? 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-teal-500/15 bg-white/75 backdrop-blur-md transition-colors duration-300 dark:border-teal-400/10 dark:bg-slate-950/75">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-teal-700 text-white shadow-sm shadow-teal-500/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="bg-linear-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent dark:from-teal-300 dark:to-teal-500">
              AI Budget
            </span>
          </Link>

          <nav className="hidden md:flex md:items-center md:gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Button
            onClick={openSheet}
            variant="outline"
            size="sm"
            className="group relative overflow-hidden border-teal-500/30 bg-teal-500/10 text-teal-700 transition-all hover:border-teal-500/50 hover:bg-teal-500/20 hover:shadow-sm hover:shadow-teal-500/10 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 dark:hover:bg-teal-400/20"
          >
            <Sparkles className="mr-1.5 h-4 w-4 text-teal-600 transition-transform duration-300 group-hover:rotate-12 dark:text-teal-400" />
            <span className="font-semibold">AI Planner</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Wishlist"
            className="relative text-slate-700 hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-200 dark:hover:bg-rose-400/10 dark:hover:text-rose-400"
          >
            <Link href="/wishlist">
              <Heart className="h-5 w-5" />
              {wishlistItemsCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white shadow-sm">
                  {wishlistItemsCount}
                </span>
              )}
            </Link>
          </Button>

          <Button
            onClick={openCart}
            variant="ghost"
            size="icon"
            aria-label="Shopping Cart"
            className="relative text-slate-700 hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[11px] font-bold text-white shadow-sm dark:bg-teal-500">
                {cartItemsCount}
              </span>
            )}
          </Button>

          <AnimatedThemeToggler className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-teal-500/10 hover:text-teal-600 dark:text-slate-200 dark:hover:bg-teal-400/10 dark:hover:text-teal-400" />

          <div className="mx-0.5 hidden h-6 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

          <Show when="signed-in">
            <UserInfo />
          </Show>

          <Show when="signed-out">
            <GuestButtons />
          </Show>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
