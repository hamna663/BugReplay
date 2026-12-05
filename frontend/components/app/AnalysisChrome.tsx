"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

export function AnalysisContextBar({
  repoId,
  prId,
  analysisId = "A-102",
  prTitle = "PR #24 – Update authentication",
}: {
  repoId: string;
  prId: string;
  analysisId?: string;
  prTitle?: string;
}) {
  return (
    <div className="glass-panel mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
      <div className="flex flex-wrap items-center gap-3 text-[13px]">
        <Icon name="folder" size={16} className="text-[var(--text-secondary)]" />
        <Link
          href={`/repositories/${repoId}`}
          className="font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
        >
          {repoId}
        </Link>
        <span className="text-[var(--text-muted)]">/</span>
        <Icon name="pr" size={16} className="text-[var(--text-secondary)]" />
        <Link
          href={`/repositories/${repoId}/pull-requests/${prId}`}
          className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          {prTitle}
        </Link>
      </div>
      <Badge style="muted">ANALYSIS {analysisId}</Badge>
    </div>
  );
}

export function AnalysisTabs({
  repoId,
  prId,
  active,
}: {
  repoId: string;
  prId: string;
  active:
    | "overview"
    | "diff"
    | "test-gaps"
    | "tests"
    | "review"
    | "execution"
    | "reproduction"
    | "summary";
}) {
  const base = `/repositories/${repoId}/pull-requests/${prId}/analysis`;
  const tabs = [
    { key: "overview", label: "Overview", href: base },
    { key: "diff", label: "Code Changes", href: `${base}/diff` },
    { key: "test-gaps", label: "Test Gap Analysis", href: `${base}/test-gaps` },
    { key: "tests", label: "Generated Test Cases", href: `${base}/tests` },
    { key: "review", label: "Test Case Review", href: `${base}/review` },
    {
      key: "execution",
      label: "Test Execution Results",
      href: `${base}/execution`,
    },
    {
      key: "reproduction",
      label: "Bug Reproduction",
      href: `${base}/reproduction`,
    },
    { key: "summary", label: "Analysis Summary", href: `${base}/summary` },
  ] as const;

  return (
    <nav
      aria-label="Analysis pipeline"
      className="mt-5 flex items-center gap-6 overflow-x-auto border-b border-[var(--border-subtle)]"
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
