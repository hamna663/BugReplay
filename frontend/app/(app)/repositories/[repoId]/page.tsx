"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  ButtonLink,
  IconTile,
  StatCard,
} from "@/components/ui/Primitives";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";
import {
  BUG_REPORTS,
  HANDOVER_RECORDS,
  PULL_REQUESTS,
  statusBadgeStyle,
} from "@/lib/mock-data";

export default function RepositoryOverviewPage() {
  const params = useParams<{ repoId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const repo = useRepo(repoId);

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name}`}>
      {/* Header Panel */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-[20px] p-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <IconTile icon="folder" size="lg" tone="blue" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-[26px] font-bold text-[var(--text-primary)]">
                {repo.name}
              </h1>
              <Badge style={statusBadgeStyle(repo.status)}>{repo.status}</Badge>
              <Badge style="blue">{repo.language}</Badge>
            </div>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              {repo.owner.replace("@", "")} · {repo.description} · Last
              synchronized {repo.lastSync}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink
            href={`/repositories/${repo.id}/settings`}
            variant="ghost"
            size="sm"
          >
            GitHub
          </ButtonLink>
          <ButtonLink
            href={`/repositories/${repo.id}/pull-requests/24/analysis`}
            variant="primary"
            size="sm"
            iconRight="arrow"
          >
            Analyze Pull Request
          </ButtonLink>
        </div>
      </div>

      <RepoTabs repoId={repo.id} active="overview" />

      {/* 6 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard icon="pr" value={repo.totalPrs} label="TOTAL PRS" tone="cyan" />
        <StatCard icon="pr" value={repo.openPrs} label="OPEN PRS" tone="blue" />
        <StatCard icon="scan" value={repo.analyses} label="ANALYZED" tone="violet" />
        <StatCard icon="target" value={repo.testGaps} label="TEST GAPS" tone="amber" />
        <StatCard icon="play" value={repo.testsExecuted} label="TESTS EXECUTED" tone="teal" />
        <StatCard icon="bug" value={repo.bugs} label="BUGS" tone="pink" />
      </div>

      {/* Main 2-column grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 cols */}
        <div className="space-y-6 lg:col-span-8">
          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                Recent Pull Requests
              </h2>
              <Link
                href={`/repositories/${repo.id}/pull-requests`}
                className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#22d3ee]"
              >
                VIEW ALL
              </Link>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-card)]">
              <table className="w-full min-w-[540px] text-left">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <th className="px-4 py-3">PR</th>
                    <th className="px-4 py-3">TITLE</th>
                    <th className="px-4 py-3">AUTHOR</th>
                    <th className="px-4 py-3">ANALYSIS</th>
                    <th className="px-4 py-3">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
                  {PULL_REQUESTS.slice(0, 3).map((pr) => (
                    <tr key={pr.id} className="hover:bg-[var(--surface-subtle)]">
                      <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">
                        <Link
                          href={`/repositories/${repo.id}/pull-requests/${pr.id}`}
                          className="hover:text-[#22d3ee]"
                        >
                          {pr.number}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-primary)]">
                        <Link
                          href={`/repositories/${repo.id}/pull-requests/${pr.id}`}
                          className="hover:text-[#22d3ee]"
                        >
                          {pr.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                        {pr.author}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge
                          style={statusBadgeStyle(
                            pr.analysisStatus === "NOT ANALYZED"
                              ? "PENDING"
                              : pr.analysisStatus
                          )}
                        >
                          {pr.analysisStatus === "NOT ANALYZED"
                            ? "PENDING"
                            : pr.analysisStatus}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge style={statusBadgeStyle(pr.status)}>
                          {pr.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                Analysis Activity
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                LAST 30 DAYS
              </span>
            </div>
            <svg viewBox="0 0 668 180" className="mt-4 h-[180px] w-full overflow-visible">
              <defs>
                <linearGradient id="repoChartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f9488" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0f9488" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M0,145 C80,120 140,80 210,96 C280,112 350,48 430,62 C510,76 580,28 668,42 L668,180 L0,180 Z"
                fill="url(#repoChartGrad)"
              />
              <path
                d="M0,145 C80,120 140,80 210,96 C280,112 350,48 430,62 C510,76 580,28 668,42"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Right 4 cols */}
        <div className="space-y-6 lg:col-span-4">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Repository Information
            </h2>
            <div className="mt-5 space-y-3.5 text-[13px]">
              {[
                ["Owner", repo.owner.replace("@", "")],
                ["Language", repo.language === "PYTHON" ? "Python" : "JavaScript"],
                ["Default branch", repo.defaultBranch],
                ["Visibility", repo.visibility === "PRIVATE" ? "Private" : "Public"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">{k}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Recent Bug Reports
            </h2>
            <div className="mt-4 space-y-3">
              {BUG_REPORTS.slice(0, 2).map((b) => (
                <Link
                  key={b.id}
                  href={`/bug-reports/${b.id}`}
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[var(--border-strong)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <IconTile icon="bug" size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">
                        {b.id}
                      </div>
                      <div className="truncate text-[12px] text-[var(--text-secondary)]">
                        {b.title}
                      </div>
                    </div>
                  </div>
                  <Badge style={statusBadgeStyle(b.status)}>{b.status}</Badge>
                </Link>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Latest Handover Records
            </h2>
            <div className="mt-4 space-y-3">
              {HANDOVER_RECORDS.slice(0, 1).map((h) => (
                <Link
                  key={h.id}
                  href={`/handover/${h.id}`}
                  className="flex items-center gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[var(--border-strong)]"
                >
                  <IconTile icon="book" size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium text-[var(--text-primary)]">
                      {h.title}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      PR {h.prNumber} · {h.createdAgo}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
