"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  IconTile,
  StatCard,
} from "@/components/ui/Primitives";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";

const PROGRESS_STEPS = [
  { title: "Fetching Repository Data", step: "Step 1 of 6" },
  { title: "Analyzing Code Changes", step: "Step 2 of 6" },
  { title: "Examining Existing Tests", step: "Step 3 of 6" },
  { title: "Identifying Test Gaps", step: "Step 4 of 6" },
  { title: "Generating Test Cases", step: "Step 5 of 6" },
  { title: "Analysis Completed", step: "Step 6 of 6" },
];

export default function AnalysisOverviewPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";
  const base = `/repositories/${repoId}/pull-requests/${prId}/analysis`;

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Analysis`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Analysis Overview
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Analysis A-102 · Completed
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm">
            Cancel Analysis
          </Button>
          <ButtonLink href={`${base}/summary`} variant="primary" size="sm" iconRight="arrow">
            View Summary
          </ButtonLink>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="overview" />

      {/* 5 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon="doc" value={8} label="FILES ANALYZED" />
        <StatCard icon="code" value={14} label="FUNCTIONS MODIFIED" />
        <StatCard icon="scan" value={5} label="TEST GAPS FOUND" />
        <StatCard icon="flask" value={12} label="TESTS GENERATED" />
        <StatCard icon="bug" value={2} label="BUGS IDENTIFIED" />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Analysis Progress */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Analysis Progress
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              STARTED 14:02 · COMPLETED 14:09
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {PROGRESS_STEPS.map((s) => (
              <div
                key={s.title}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
              >
                <div className="flex items-center gap-3.5">
                  <IconTile icon="check" size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {s.title}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      {s.step}
                    </div>
                  </div>
                </div>
                <Badge style="solid">DONE</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Results Preview */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-6 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Results Preview
          </h2>

          <div className="mt-5 flex items-center justify-between text-[13px]">
            <span className="text-[var(--text-secondary)]">
              Language validation
            </span>
            <Badge style="blue">JAVASCRIPT</Badge>
          </div>

          <div className="mt-5 space-y-3">
            {[
              {
                icon: "scan" as const,
                title: "Identified Test Gaps",
                count: 5,
                href: `${base}/test-gaps`,
              },
              {
                icon: "flask" as const,
                title: "Generated Test Cases",
                count: 12,
                href: `${base}/tests`,
              },
              {
                icon: "x" as const,
                title: "Failed Tests",
                count: 3,
                href: `${base}/execution`,
              },
              {
                icon: "bug" as const,
                title: "Detected Bugs",
                count: 2,
                href: `${base}/reproduction`,
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="flex items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 transition-colors hover:border-[#22d3ee]"
              >
                <div className="flex items-center gap-3.5">
                  <IconTile icon={item.icon} size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      View details
                    </div>
                  </div>
                </div>
                <span className="font-display text-[22px] font-bold text-[var(--text-primary)]">
                  {item.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
