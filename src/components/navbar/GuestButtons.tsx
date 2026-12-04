'use client';

import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';

interface GuestButtonsProps {
  fullWidth?: boolean;
  onNavigate?: () => void;
}

const GuestButtons = ({ fullWidth = false, onNavigate }: GuestButtonsProps) => {
  const layoutClass = fullWidth
    ? 'grid w-full grid-cols-2 gap-2.5'
    : 'flex items-center gap-2';
  const itemClass = fullWidth ? 'w-full justify-center' : '';

  return (
    <div className={layoutClass}>
      <Link
        href="/sign-in"
        onClick={onNavigate}
        className={`${buttonVariants({ variant: 'outline', size: 'sm' })} ${itemClass}`}
      >
        Login
      </Link>
      <Link
        href="/sign-up"
        onClick={onNavigate}
        className={`${buttonVariants({ size: 'sm' })} ${itemClass}`}
      >
        Sign Up
      </Link>
    </div>
  );
};

export default GuestButtons;
