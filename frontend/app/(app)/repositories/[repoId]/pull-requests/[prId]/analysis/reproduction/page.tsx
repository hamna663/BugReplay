"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  IconTile,
  ProgressBar,
  StatCard,
} from "@/components/ui/Primitives";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";
import { BUG_REPORTS, statusBadgeStyle } from "@/lib/mock-data";

export default function BugReproductionPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";

  const prBugs = [
    BUG_REPORTS[0],
    {
      ...BUG_REPORTS[2],
      id: "BUG-015",
      title: "Session persists after logout",
      status: "IN PROGRESS" as const,
      fn: "verifyToken",
    },
  ];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [reproducing, setReproducing] = useState(false);

  const active = prBugs[selectedIdx] ?? prBugs[0];

  const handleReproduce = () => {
    setReproducing(true);
    setTimeout(() => setReproducing(false), 900);
  };

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Bug Reproduction`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Bug Reproduction
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            PR #{prId} · 2 bugs detected
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink
            href={`/repositories/${repoId}/pull-requests/${prId}/analysis/execution`}
            variant="ghost"
            size="sm"
          >
            View Test Results
          </ButtonLink>
          <ButtonLink
            href={`/bug-reports/${active.id}`}
            variant="primary"
            size="sm"
            iconRight="arrow"
          >
            Generate Bug Report
          </ButtonLink>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="reproduction" />

      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="bug" value={2} label="TOTAL BUGS" />
        <StatCard icon="check" value={1} label="REPRODUCED" />
        <StatCard icon="x" value={1} label="FAILED REPRODUCTIONS" />
        <StatCard icon="refresh" value={6} label="ATTEMPTS" />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Bug Selector */}
        <div className="glass-panel rounded-[20px] p-5 lg:col-span-4 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Bugs
          </h2>
          <div className="mt-4 space-y-3">
            {prBugs.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                  idx === selectedIdx
                    ? "border-[#22d3ee] bg-[#0891b2]/15"
                    : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">
                    {b.id}
                  </span>
                  <Badge style={statusBadgeStyle(b.status)}>{b.status}</Badge>
                </div>
                <div className="mt-2 text-[14px] font-medium text-[var(--text-primary)]">
                  {b.title}
                </div>
                <div className="mt-1 font-mono text-[12px] text-[var(--text-secondary)]">
                  {b.fn} · 3 attempts
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Bug Reproduction Detail */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-[20px] font-bold text-[var(--text-primary)]">
              {active.id} · {active.title}
            </h2>
            <Badge style={statusBadgeStyle(active.status)}>
              {active.status}
            </Badge>
          </div>

          <div className="mt-5 space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Related failed test
              </span>
              <span className="font-mono text-[var(--text-primary)]">
                {active.relatedTest}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Affected function
              </span>
              <span className="font-mono text-[var(--text-primary)]">
                {active.file} · {active.fn}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--text-secondary)]">Consistency</span>
              <div className="flex items-center gap-3">
                <div className="w-40">
                  <ProgressBar value={active.consistency} max={100} />
                </div>
                <span className="font-mono text-[var(--text-primary)]">
                  {active.consistency}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Attempts</span>
              <span className="text-[var(--text-primary)]">
                {active.attemptsSummary}
              </span>
            </div>
          </div>

          <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            REPRODUCTION STEPS
          </div>
          <div className="mt-3 space-y-2.5">
            {active.steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3 text-[14px]">
                <span className="icon-tile-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold">
                  {i + 1}
                </span>
                <span className="text-[var(--text-primary)]">{step}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            ATTEMPT HISTORY
          </div>
          <div className="mt-3 space-y-2.5">
            {[
              { label: "Attempt 1 · 14:15", note: "Token expired 60s ago" },
              { label: "Attempt 2 · 14:16", note: "Token expired 60s ago" },
              { label: "Attempt 3 · 14:16", note: "Token expired 60s ago" },
            ].map((a) => (
              <div
                key={a.label}
                className="flex items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
              >
                <div className="flex items-center gap-3">
                  <IconTile icon="refresh" size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {a.label}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      {a.note}
                    </div>
                  </div>
                </div>
                <Badge style="solid">REPRODUCED</Badge>
              </div>
            ))}
          </div>

          <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            EXECUTION LOGS
          </div>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {active.logs.join("\n")}
          </pre>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="sm"
              iconLeft="refresh"
              onClick={handleReproduce}
            >
              {reproducing ? "Replaying 3x…" : "Reproduce Again"}
            </Button>
            <ButtonLink
              href={`/repositories/${repoId}/pull-requests/${prId}/analysis/execution`}
              variant="ghost"
              size="sm"
            >
              View Test Results
            </ButtonLink>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
