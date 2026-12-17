import React from "react";
import { AmbientBackdrop } from "@/components/ui/Primitives";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <AmbientBackdrop />
      <Link
        href="/"
        aria-label="Go to home page"
        className="absolute left-6 top-6 z-20 sm:left-16 sm:top-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-input)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee]"
      >
        <Icon name="arrow" className="rotate-180" size={18} />
      </Link>
      <div className="absolute right-6 top-6 z-20 sm:right-16 sm:top-8">
        <ThemeToggle />
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
