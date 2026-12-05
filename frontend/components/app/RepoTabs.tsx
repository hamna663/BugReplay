"use client";

import React from "react";
import Link from "next/link";
import { REPOSITORIES } from "@/lib/mock-data";

export function useRepo(repoId: string) {
  return (
    REPOSITORIES.find((r) => r.id === repoId) ?? REPOSITORIES[0]
  );
}

export function RepoTabs({
  repoId,
  active,
}: {
  repoId: string;
  active:
    | "overview"
    | "pull-requests"
    | "architecture"
    | "test-gaps"
    | "bug-reports"
    | "analysis-history"
    | "handover"
    | "settings";
}) {
  const tabs = [
    { key: "overview", label: "Overview", href: `/repositories/${repoId}` },
    {
      key: "pull-requests",
      label: "Pull Requests",
      href: `/repositories/${repoId}/pull-requests`,
    },
    {
      key: "architecture",
      label: "Architecture",
      href: `/repositories/${repoId}/architecture`,
    },
    {
      key: "test-gaps",
      label: "Test Gaps",
      href: `/repositories/${repoId}/test-gaps`,
    },
    {
      key: "bug-reports",
      label: "Bug Reports",
      href: `/repositories/${repoId}/bug-reports`,
    },
    {
      key: "analysis-history",
      label: "Analysis History",
      href: `/repositories/${repoId}/analysis-history`,
    },
    {
      key: "handover",
      label: "Knowledge Handover",
      href: `/repositories/${repoId}/handover`,
    },
    {
      key: "settings",
      label: "Settings",
      href: `/repositories/${repoId}/settings`,
    },
  ] as const;

  return (
    <nav
      aria-label="Repository sections"
      className="mt-6 flex items-center gap-6 overflow-x-auto border-b border-[var(--border-subtle)]"
    >
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Link
            key={t.key}
            href={t.href}
            className={`relative shrink-0 pb-3 text-[14px] font-medium transition-colors ${
              isActive
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
