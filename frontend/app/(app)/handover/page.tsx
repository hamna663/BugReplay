"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { FilterSelect } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { HANDOVER_RECORDS } from "@/lib/mock-data";

export default function KnowledgeHandoverPage() {
  const [search, setSearch] = useState("");
  const [repo, setRepo] = useState("ALL");
  const [pr, setPr] = useState("ALL");

  const filtered = HANDOVER_RECORDS.filter((r) => {
    const mSearch =
      !search.trim() ||
      `${r.id} ${r.title} ${r.repoName}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mRepo = repo === "ALL" || r.repoName === repo;
    const mPr = pr === "ALL" || r.prNumber === pr;
    return mSearch && mRepo && mPr;
  });

  return (
    <AppShell breadcrumb="Knowledge Handover">
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Knowledge Handover
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          Technical context captured from every analysis
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search records…"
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
          options={["#24", "#21", "#20", "#19"]}
          onChange={setPr}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[780px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">RECORD</th>
              <th className="px-5 py-3">TITLE</th>
              <th className="px-5 py-3">REPOSITORY</th>
              <th className="px-5 py-3">PR</th>
              <th className="px-5 py-3">GAPS</th>
              <th className="px-5 py-3">BUGS</th>
              <th className="px-5 py-3">CREATED</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {r.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.title}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.repoName}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.prNumber}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.gapsCount}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.bugsCount}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.createdDate.replace(" 2026", "")}
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={`/handover/${r.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                  >
                    <span>View Record</span>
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
