"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, FilterSelect } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";
import { PULL_REQUESTS, statusBadgeStyle } from "@/lib/mock-data";

export default function RepositoryPullRequestsPage() {
  const params = useParams<{ repoId: string }>();
  const repo = useRepo(params?.repoId || "frontend-app");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [analysis, setAnalysis] = useState("ALL");
  const [author, setAuthor] = useState("ALL");

  const filtered = PULL_REQUESTS.filter((pr) => {
    const mSearch =
      !search.trim() ||
      `${pr.number} ${pr.title} ${pr.branch}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mStatus = status === "ALL" || pr.status === status;
    const mAnalysis = analysis === "ALL" || pr.analysisStatus === analysis;
    const mAuthor = author === "ALL" || pr.author === author;
    return mSearch && mStatus && mAnalysis && mAuthor;
  });

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name} / Pull Requests`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Pull Requests
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            {repo.name} · Review and analyze open pull requests
          </p>
        </div>
        <Button variant="ghost" size="sm" iconLeft="refresh">
          Refresh
        </Button>
      </div>

      <RepoTabs repoId={repo.id} active="pull-requests" />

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
          label="Status"
          value={status}
          options={["OPEN", "MERGED", "CLOSED"]}
          onChange={setStatus}
        />
        <FilterSelect
          label="Analysis"
          value={analysis}
          options={["ANALYZED", "RUNNING", "NOT ANALYZED"]}
          onChange={setAnalysis}
        />
        <FilterSelect
          label="Author"
          value={author}
          options={["alexm", "priya", "sam"]}
          onChange={setAuthor}
        />
      </div>

      {/* Table */}
      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">PULL REQUEST</th>
              <th className="px-5 py-3">AUTHOR</th>
              <th className="px-5 py-3">BRANCH</th>
              <th className="px-5 py-3">FILES</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">ANALYSIS</th>
              <th className="px-5 py-3">UPDATED</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((pr) => (
              <tr key={pr.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  <Link
                    href={`/repositories/${repo.id}/pull-requests/${pr.id}`}
                    className="hover:text-[#22d3ee]"
                  >
                    {pr.number} {pr.title}
                  </Link>
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {pr.author}
                </td>
                <td className="px-5 py-3.5 font-mono text-[12px] text-[var(--text-secondary)]">
                  {pr.branch}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {pr.filesCount}
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(pr.status)}>{pr.status}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(pr.analysisStatus)}>
                    {pr.analysisStatus}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {pr.updatedAgo}
                </td>
                <td className="px-5 py-3.5">
                  <Link
                    href={
                      pr.analysisStatus === "NOT ANALYZED" && pr.status === "OPEN"
                        ? `/repositories/${repo.id}/pull-requests/${pr.id}/analysis`
                        : `/repositories/${repo.id}/pull-requests/${pr.id}`
                    }
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                  >
                    <span>
                      {pr.analysisStatus === "NOT ANALYZED" && pr.status === "OPEN"
                        ? "Analyze"
                        : "View"}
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
