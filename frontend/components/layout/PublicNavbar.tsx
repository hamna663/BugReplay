"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo, ButtonLink } from "@/components/ui/Primitives";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Icon } from "@/components/ui/Icon";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        background: "var(--surface-nav)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 lg:px-16">
        <BrandLogo href="/" />

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[15px] font-medium transition-colors ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full transition-opacity ${
                    active ? "bg-[#0f9488] opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <ButtonLink href="/login" variant="ghost" size="sm">
            Login
          </ButtonLink>
          <ButtonLink href="/signup" variant="primary" size="sm" iconRight="arrow">
            Get Started
          </ButtonLink>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-card)] bg-[var(--surface-ghost)] text-[var(--text-primary)]"
          >
            <Icon name={mobileOpen ? "x" : "layers"} size={18} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-6 py-4 md:hidden"
          style={{
            background: "var(--surface-sidebar)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-medium text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3">
              <ButtonLink href="/login" variant="ghost" size="sm" className="flex-1">
                Login
              </ButtonLink>
              <ButtonLink href="/signup" variant="primary" size="sm" className="flex-1">
                Get Started
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
