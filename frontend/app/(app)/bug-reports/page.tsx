"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  FilterSelect,
  StatCard,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import { BUG_REPORTS, statusBadgeStyle } from "@/lib/mock-data";

export default function AllBugReportsPage() {
  const [search, setSearch] = useState("");
  const [repo, setRepo] = useState("ALL");
  const [pr, setPr] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [exportOpen, setExportOpen] = useState(false);

  const filtered = BUG_REPORTS.filter((b) => {
    const mSearch =
      !search.trim() ||
      `${b.id} ${b.title} ${b.file} ${b.repoName}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mRepo = repo === "ALL" || b.repoName === repo;
    const mPr = pr === "ALL" || b.prNumber === pr;
    const mStatus = status === "ALL" || b.status === status;
    return mSearch && mRepo && mPr && mStatus;
  });

  return (
    <AppShell breadcrumb="Bug Reports">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Bug Reports
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Every bug found across your repositories
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
          Export
        </Button>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="bug" value={37} label="TOTAL BUGS" />
        <StatCard icon="check" value={29} label="REPRODUCED" />
        <StatCard icon="x" value={5} label="NOT REPRODUCED" />
        <StatCard icon="refresh" value={3} label="IN PROGRESS" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bug reports…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Repository"
          value={repo}
          options={["frontend-app", "backend-api"]}
          onChange={setRepo}
        />
        <FilterSelect
          label="Pull Request"
          value={pr}
          options={["#24", "#22", "#21", "#19"]}
          onChange={setPr}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={[
            "REPRODUCED",
            "IN PROGRESS",
            "NOT REPRODUCED",
            "ENVIRONMENT DEPENDENT",
          ]}
          onChange={setStatus}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[840px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">BUG ID</th>
              <th className="px-5 py-3">TITLE</th>
              <th className="px-5 py-3">REPOSITORY</th>
              <th className="px-5 py-3">PR</th>
              <th className="px-5 py-3">AFFECTED FILE</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">DATE</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((b) => (
              <tr key={b.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {b.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {b.title}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {b.repoName}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {b.prNumber}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {b.file}
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(b.status)}>
                    {b.status === "ENVIRONMENT DEPENDENT"
                      ? "ENV. DEPENDENT"
                      : b.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {b.date}
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/bug-reports/${b.id}`}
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
        title="Export Bug Reports"
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
