import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  ButtonLink,
  IconTile,
  ProgressBar,
  StatCard,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import {
  ANALYSIS_SESSIONS,
  BUG_REPORTS,
  HANDOVER_RECORDS,
  statusBadgeStyle,
} from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <AppShell breadcrumb="Dashboard">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Dashboard
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Overview of your development testing activities
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/repositories/connect" variant="ghost" size="sm">
            Connect Repository
          </ButtonLink>
          <ButtonLink
            href="/repositories/frontend-app/pull-requests/24/analysis"
            variant="primary"
            size="sm"
            iconRight="arrow"
          >
            Analyze Pull Request
          </ButtonLink>
        </div>
      </div>

      {/* 6 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard icon="folder" value={8} label="REPOSITORIES" tone="cyan" />
        <StatCard icon="pr" value={64} label="PRS ANALYZED" tone="blue" />
        <StatCard icon="scan" value={142} label="TEST GAPS" tone="violet" />
        <StatCard icon="play" value={420} label="TESTS EXECUTED" tone="teal" />
        <StatCard icon="bug" value={37} label="BUGS DETECTED" tone="pink" />
        <StatCard icon="check" value={29} label="REPRODUCED BUGS" tone="amber" />
      </div>

      {/* Middle Row: Analysis Activity + Test Execution Summary */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Analysis Activity
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              LAST 30 DAYS
            </span>
          </div>
          <div className="mt-5">
            <svg
              viewBox="0 0 668 200"
              className="h-[200px] w-full overflow-visible"
              aria-label="Analysis activity last 30 days"
            >
              <defs>
                <linearGradient id="dashChartGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.48" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.04" />
                </linearGradient>
                <linearGradient id="dashChartStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="55%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <line x1="0" y1="50" x2="668" y2="50" stroke="var(--grid-line)" strokeDasharray="4 4" />
              <line x1="0" y1="100" x2="668" y2="100" stroke="var(--grid-line)" strokeDasharray="4 4" />
              <line x1="0" y1="150" x2="668" y2="150" stroke="var(--grid-line)" strokeDasharray="4 4" />
              <path
                d="M0,152 C70,136 125,96 190,108 C255,120 315,64 385,78 C455,92 520,38 595,48 C630,52 650,42 668,36 L668,200 L0,200 Z"
                fill="url(#dashChartGrad)"
              />
              <path
                d="M0,152 C70,136 125,96 190,108 C255,120 315,64 385,78 C455,92 520,38 595,48 C630,52 650,42 668,36"
                fill="none"
                stroke="url(#dashChartStroke)"
                strokeWidth="3"
              />
              <circle cx="520" cy="51" r="5.5" fill="#ffffff" stroke="#ec4899" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        <div className="glass-panel rounded-[20px] p-6 lg:col-span-4">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Test Execution Summary
          </h2>
          <div className="mt-6 space-y-5">
            {[
              { label: "Passed", count: 302, max: 420, tone: "teal" as const },
              { label: "Failed", count: 76, max: 420, tone: "pink" as const },
              { label: "Errors", count: 29, max: 420, tone: "violet" as const },
              { label: "Timeouts", count: 13, max: 420, tone: "amber" as const },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-[72px_1fr_36px] items-center gap-3">
                <span className="text-[13px] text-[var(--text-secondary)]">
                  {row.label}
                </span>
                <ProgressBar value={row.count} max={row.max} tone={row.tone} />
                <span className="text-right font-mono text-[13px] text-[var(--text-primary)]">
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Pull Request Analyses Table */}
      <div className="glass-panel mt-7 rounded-[20px] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Recent Pull Request Analyses
          </h2>
          <Link
            href="/analysis-history"
            className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#22d3ee]"
          >
            VIEW ALL
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border-card)]">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="px-5 py-3">PR</th>
                <th className="px-5 py-3">REPOSITORY</th>
                <th className="px-5 py-3">TEST GAPS</th>
                <th className="px-5 py-3">BUGS</th>
                <th className="px-5 py-3">STATUS</th>
                <th className="px-5 py-3">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
              {ANALYSIS_SESSIONS.slice(0, 4).map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                    {row.prNumber}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    {row.repoName}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    {row.gaps}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    {row.bugs}
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge style={statusBadgeStyle(row.status)}>
                      {row.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/repositories/${row.repoId}/pull-requests/${row.prNumber.replace("#", "")}/analysis`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                    >
                      <span>View</span>
                      <Icon name="arrow" size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Row: Latest Bug Reports + Recent Handover Records */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Latest Bug Reports
            </h2>
            <Link
              href="/bug-reports"
              className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#22d3ee]"
            >
              VIEW ALL
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {BUG_REPORTS.slice(0, 3).map((bug) => (
              <Link
                key={bug.id}
                href={`/bug-reports/${bug.id}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3.5">
                  <IconTile icon="bug" size="sm" tone="pink" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {bug.id} · {bug.title}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                      {bug.repoName} · PR {bug.prNumber}
                    </div>
                  </div>
                </div>
                <Badge style={statusBadgeStyle(bug.status)}>{bug.status}</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[20px] p-6 lg:col-span-4">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Recent Handover Records
          </h2>
          <div className="mt-4 space-y-3">
            {HANDOVER_RECORDS.slice(0, 2).map((rec) => (
              <Link
                key={rec.id}
                href={`/handover/${rec.id}`}
                className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 transition-colors hover:border-[var(--border-strong)]"
              >
                <IconTile icon="book" size="sm" tone="violet" />
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                    {rec.title}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    PR {rec.prNumber} · {rec.createdAgo}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
