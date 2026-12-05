"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/ui/Primitives";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useWorkspace } from "@/components/WorkspaceProvider";

interface NavItem {
  label: string;
  href: string;
  icon: IconName;
  match: (pathname: string) => boolean;
}

const MAIN_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "layers",
    match: (p) => p === "/dashboard" || p === "/search" || p === "/ui-states",
  },
  {
    label: "Repositories",
    href: "/repositories",
    icon: "github",
    match: (p) => p.startsWith("/repositories"),
  },
  {
    label: "Teams",
    href: "/teams",
    icon: "users",
    match: (p) => p.startsWith("/teams"),
  },
  {
    label: "Bug Reports",
    href: "/bug-reports",
    icon: "bug",
    match: (p) => p.startsWith("/bug-reports"),
  },
  {
    label: "Analysis History",
    href: "/analysis-history",
    icon: "clock",
    match: (p) => p.startsWith("/analysis-history"),
  },
  {
    label: "Knowledge Handover",
    href: "/handover",
    icon: "book",
    match: (p) => p.startsWith("/handover"),
  },
];

const PREF_ITEMS: NavItem[] = [
  {
    label: "Notifications",
    href: "/notifications",
    icon: "bell",
    match: (p) => p.startsWith("/notifications"),
  },
  {
    label: "Profile",
    href: "/profile",
    icon: "user",
    match: (p) => p.startsWith("/profile"),
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "sliders",
    match: (p) => p.startsWith("/settings"),
  },
];

const ADMIN_ITEMS: NavItem[] = [
  {
    label: "Admin",
    href: "/admin",
    icon: "shield",
    match: (p) => p.startsWith("/admin"),
  },
];

export function AppShell({
  breadcrumb,
  children,
}: {
  breadcrumb: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { actingRole } = useWorkspace();
  const [searchValue, setSearchValue] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const formattedRole =
    actingRole.charAt(0) + actingRole.slice(1).toLowerCase();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchValue.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const renderGroup = (title: string, items: NavItem[]) => (
    <div className="mt-5 first:mt-0">
      <div className="mb-2 px-3 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        {title}
      </div>
      <div className="space-y-1">
        {items.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex h-[41px] items-center gap-3 rounded-xl px-3.5 text-[14px] font-medium transition-all ${
                active
                  ? "btn-primary-gradient text-white"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon name={item.icon} size={17} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen w-full">
      {/* Subtle multi-color ambient glow across the entire app */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full blur-[150px]"
          style={{ background: "rgba(6, 182, 212, 0.16)" }}
        />
        <div
          className="absolute right-[-120px] top-[18%] h-[440px] w-[440px] rounded-full blur-[150px]"
          style={{ background: "rgba(124, 58, 237, 0.14)" }}
        />
        <div
          className="absolute bottom-[-140px] left-[28%] h-[420px] w-[420px] rounded-full blur-[150px]"
          style={{ background: "rgba(236, 72, 153, 0.13)" }}
        />
      </div>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Fixed 240px Sidebar matching Figma */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[240px] shrink-0 flex-col justify-between border-r px-4 py-6 backdrop-blur-xl transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "var(--surface-sidebar)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <div className="mb-7 px-1">
            <BrandLogo href="/dashboard" subtitle="AI TESTING PLATFORM" />
          </div>
          {renderGroup("MAIN", MAIN_ITEMS)}
          {renderGroup("PREFERENCES", PREF_ITEMS)}
          {renderGroup("ADMIN", ADMIN_ITEMS)}
        </div>

        <div className="mt-6 space-y-2 pt-4">
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-[14px] border border-[var(--border-card)] bg-[var(--surface-input)] p-2.5 transition-colors hover:border-[var(--border-strong)]"
          >
            <span className="icon-tile-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]">
              <Icon name="user" size={16} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-[var(--text-primary)]">
                Alex Morgan
              </span>
              <span className="block truncate text-[11px] text-[var(--text-muted)]">
                {formattedRole}
              </span>
            </span>
          </Link>

          <Link
            href="/login"
            className="flex h-10 items-center gap-3 rounded-xl px-3.5 text-[14px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
          >
            <Icon name="logout" size={17} />
            <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* 72px Topbar matching Figma */}
        <header
          className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center justify-between gap-4 border-b px-5 backdrop-blur-xl lg:px-10"
          style={{
            background: "var(--surface-topbar)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--surface-ghost)] text-[var(--text-primary)] lg:hidden"
            >
              <Icon name="layers" size={16} />
            </button>
            <div className="truncate font-mono text-[13px] font-medium text-[var(--text-secondary)] sm:text-[14px]">
              {breadcrumb}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <form onSubmit={handleSearch} className="hidden md:block">
              <div className="flex h-10 w-[260px] items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 lg:w-[320px]">
                <Icon
                  name="scan"
                  size={16}
                  className="mr-2.5 shrink-0 text-[var(--text-muted)]"
                />
                <input
                  type="search"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="Search repositories, PRs, bugs…"
                  aria-label="Global search"
                  className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
              </div>
            </form>

            <ThemeToggle className="hidden sm:inline-flex" />

            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Icon name="bell" size={18} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0f9488] px-1 font-mono text-[10px] font-bold text-white">
                3
              </span>
            </Link>

            <Link
              href="/profile"
              aria-label="User profile"
              className="icon-tile-gradient flex h-10 w-10 items-center justify-center rounded-[10px]"
            >
              <Icon name="user" size={18} />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 py-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
