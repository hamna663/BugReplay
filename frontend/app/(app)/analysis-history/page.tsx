"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, FilterSelect } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { ANALYSIS_SESSIONS, statusBadgeStyle } from "@/lib/mock-data";

export default function GlobalAnalysisHistoryPage() {
  const [search, setSearch] = useState("");
  const [repo, setRepo] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  const filtered = ANALYSIS_SESSIONS.filter((s) => {
    const mSearch =
      !search.trim() ||
      `${s.id} ${s.repoName} ${s.prTitle}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mRepo = repo === "ALL" || s.repoName === repo;
    const mStatus = status === "ALL" || s.status === status;
    return mSearch && mRepo && mStatus;
  });

  return (
    <AppShell breadcrumb="Analysis History">
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Analysis History
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          Every analysis session across your repositories
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search analyses…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Repository"
          value={repo}
          options={["frontend-app", "backend-api", "mobile-client"]}
          onChange={setRepo}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={["COMPLETED", "RUNNING", "FAILED"]}
          onChange={setStatus}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">ANALYSIS</th>
              <th className="px-5 py-3">REPOSITORY</th>
              <th className="px-5 py-3">PULL REQUEST</th>
              <th className="px-5 py-3">GAPS</th>
              <th className="px-5 py-3">BUGS</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">DATE</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {s.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {s.repoName}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {s.prTitle}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {s.gaps}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {s.bugs}
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(s.status)}>{s.status}</Badge>
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {s.date}
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/repositories/${s.repoId}/pull-requests/${s.prNumber.replace("#", "")}/analysis`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                  >
                    <span>
                      {s.status === "COMPLETED" ? "Reopen Analysis" : "View"}
                    </span>
                    <Icon name="arrow" size={14} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
