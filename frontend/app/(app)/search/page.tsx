"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, FilterSelect, IconTile } from "@/components/ui/Primitives";
import { Icon, type IconName } from "@/components/ui/Icon";

interface SearchResult {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
  category: "PULL REQUEST" | "BUG REPORT" | "HANDOVER" | "REPOSITORY" | "HISTORY";
  href: string;
}

const ALL_RESULTS: SearchResult[] = [
  {
    id: "S-1",
    icon: "pr",
    title: "PR #24 · Update authentication",
    subtitle: "frontend-app · 2 days ago",
    category: "PULL REQUEST",
    href: "/repositories/frontend-app/pull-requests/24",
  },
  {
    id: "S-2",
    icon: "bug",
    title: "BUG-014 · Expired token accepted",
    subtitle: "frontend-app · PR #24",
    category: "BUG REPORT",
    href: "/bug-reports/BUG-014",
  },
  {
    id: "S-3",
    icon: "book",
    title: "Auth refactor handover",
    subtitle: "frontend-app · PR #24",
    category: "HANDOVER",
    href: "/handover/HR-007",
  },
  {
    id: "S-4",
    icon: "github",
    title: "auth-service",
    subtitle: "Python · Updated yesterday",
    category: "REPOSITORY",
    href: "/repositories/auth-service",
  },
  {
    id: "S-5",
    icon: "clock",
    title: "Analysis #A-102 · PR #24",
    subtitle: "5 test gaps · Completed",
    category: "HISTORY",
    href: "/repositories/frontend-app/pull-requests/24/analysis",
  },
];

const TABS: { label: string; cat: string }[] = [
  { label: "All", cat: "ALL" },
  { label: "Repositories", cat: "REPOSITORY" },
  { label: "Pull Requests", cat: "PULL REQUEST" },
  { label: "Bug Reports", cat: "BUG REPORT" },
  { label: "Handover Records", cat: "HANDOVER" },
];

function GlobalSearchContent() {
  const sp = useSearchParams();
  const [query, setQuery] = useState(sp.get("q") || "authentication");
  const [filterText, setFilterText] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [dateRange, setDateRange] = useState("ALL");

  const filtered = ALL_RESULTS.filter((item) => {
    const matchesTab = activeTab === "ALL" || item.category === activeTab;
    const matchesCat =
      categoryFilter === "ALL" || item.category === categoryFilter;
    const matchesFilter =
      !filterText ||
      `${item.title} ${item.subtitle}`
        .toLowerCase()
        .includes(filterText.toLowerCase());
    const matchesQuery =
      !query.trim() ||
      query.trim().toLowerCase() === "authentication" ||
      `${item.title} ${item.subtitle}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    return matchesTab && matchesCat && matchesFilter && matchesQuery;
  });

  return (
    <AppShell breadcrumb="Search">
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Search
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          Find repositories, pull requests, bugs and handover records
        </p>
      </div>

      {/* Main Search Input */}
      <div className="mt-7 flex h-[60px] items-center rounded-2xl border border-[var(--border-input)] bg-[var(--surface-input)] px-5">
        <Icon
          name="scan"
          size={20}
          className="mr-3.5 shrink-0 text-[var(--text-muted)]"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search repositories, PRs, bugs, handover records…"
          className="w-full bg-transparent text-[18px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-7 border-b border-[var(--border-subtle)]">
        {TABS.map((t) => {
          const active = activeTab === t.cat;
          return (
            <button
              key={t.label}
              type="button"
              onClick={() => setActiveTab(t.cat)}
              className={`relative pb-3 text-[14px] font-medium transition-colors ${
                active
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Filter Row */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon
            name="scan"
            size={15}
            className="mr-2.5 shrink-0 text-[var(--text-muted)]"
          />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter results…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Category"
          value={categoryFilter}
          options={[
            "REPOSITORY",
            "PULL REQUEST",
            "BUG REPORT",
            "HANDOVER",
            "HISTORY",
          ]}
          onChange={setCategoryFilter}
        />
        <FilterSelect
          label="Date range"
          value={dateRange}
          options={["Last 7 days", "Last 30 days", "All time"]}
          onChange={setDateRange}
        />
      </div>

      {/* Results */}
      <div className="mt-6 space-y-3">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[var(--border-card)] bg-[var(--surface-subtle)] p-4 transition-colors hover:border-[#22d3ee]"
          >
            <div className="flex items-center gap-4">
              <IconTile icon={item.icon} size="sm" />
              <div>
                <div className="text-[14px] font-medium text-[var(--text-primary)]">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  {item.subtitle}
                </div>
              </div>
            </div>
            <Badge style="muted">{item.category}</Badge>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="glass-panel rounded-2xl p-10 text-center text-[14px] text-[var(--text-secondary)]">
            No matching results found.
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function GlobalSearchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-[var(--text-secondary)]">Loading search…</div>}>
      <GlobalSearchContent />
    </Suspense>
  );
}
