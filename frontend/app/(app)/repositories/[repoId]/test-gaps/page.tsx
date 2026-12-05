"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  FilterSelect,
  StatCard,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";
import { TEST_GAPS, statusBadgeStyle } from "@/lib/mock-data";

export default function RepositoryTestGapsPage() {
  const params = useParams<{ repoId: string }>();
  const repo = useRepo(params?.repoId || "frontend-app");
  const [search, setSearch] = useState("");
  const [confidence, setConfidence] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [exportOpen, setExportOpen] = useState(false);

  const filtered = TEST_GAPS.filter((g) => {
    const mSearch =
      !search.trim() ||
      `${g.id} ${g.description} ${g.file} ${g.fn}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mConf = confidence === "ALL" || g.confidence === confidence;
    const mStatus = status === "ALL" || g.status === status;
    return mSearch && mConf && mStatus;
  });

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name} / Test Gaps`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Test Gaps
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            {repo.name} · Missing test scenarios across pull requests
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
          Export
        </Button>
      </div>

      <RepoTabs repoId={repo.id} active="test-gaps" />

      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="scan" value={31} label="TOTAL TEST GAPS" />
        <StatCard icon="zap" value={14} label="HIGH CONFIDENCE" />
        <StatCard icon="target" value={11} label="MEDIUM CONFIDENCE" />
        <StatCard icon="clock" value={6} label="LOW CONFIDENCE" />
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Confidence"
          value={confidence}
          options={["HIGH", "MEDIUM", "LOW"]}
          onChange={setConfidence}
        />
        <FilterSelect
          label="Review status"
          value={status}
          options={["PENDING REVIEW", "TEST GENERATED", "ACCEPTED", "REJECTED"]}
          onChange={setStatus}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">DESCRIPTION</th>
              <th className="px-5 py-3">FILE</th>
              <th className="px-5 py-3">FUNCTION</th>
              <th className="px-5 py-3">CONFIDENCE</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((g) => (
              <tr key={g.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {g.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {g.description}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {g.file}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {g.fn}
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(g.confidence)}>
                    {g.confidence}
                  </Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(g.status)}>{g.status}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/repositories/${repo.id}/pull-requests/24/analysis/test-gaps`}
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

      <ExportReportModal
        open={exportOpen}
        title="Export Test Gaps"
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
