'use client';

import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { useAuthUser } from '@/hooks/useAuthUser';

const UserInfo = () => {
  const { data: dbUser, isLoading } = useAuthUser();

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {dbUser?.role === 'ADMIN' && (
        <Link
          href="/dashboard"
          className="hidden items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-500/20 dark:border-teal-400/30 dark:bg-teal-400/10 dark:text-teal-300 md:flex"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Admin</span>
        </Link>
      )}

      <div className="flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-50/50 p-0.5 sm:py-1 sm:pl-3 sm:pr-1.5 dark:border-teal-400/20 dark:bg-teal-950/40">
        {isLoading ? (
          <Loader2 className="hidden h-3.5 w-3.5 animate-spin text-teal-600 dark:text-teal-400 sm:inline-block" />
        ) : (
          <span className="hidden max-w-30 truncate text-xs font-medium text-slate-700 dark:text-slate-200 sm:inline-block">
            {dbUser?.name ?? 'Welcome'}
          </span>
        )}

        <UserButton
          appearance={{
            elements: {
              avatarBox: 'h-7 w-7 ring-2 ring-teal-500/30',
            },
          }}
        />
      </div>
    </div>
  );
};

export default UserInfo;
