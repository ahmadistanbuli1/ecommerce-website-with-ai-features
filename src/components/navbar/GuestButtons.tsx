"use client";

import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

const GuestButtons = () => (
  <div className="flex items-center gap-2">
    <Link
      href="/sign-in"
      className={buttonVariants({ variant: "outline", size: "sm" })}
    >
      Login
    </Link>
    <Link href="/sign-up" className={buttonVariants({ size: "sm" })}>
      Sign Up
    </Link>
  </div>
);

export default GuestButtons;
