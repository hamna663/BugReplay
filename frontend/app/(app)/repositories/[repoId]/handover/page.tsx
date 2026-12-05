"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Icon } from "@/components/ui/Icon";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";
import { HANDOVER_RECORDS } from "@/lib/mock-data";

export default function RepositoryHandoverPage() {
  const params = useParams<{ repoId: string }>();
  const repo = useRepo(params?.repoId || "frontend-app");

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name} / Knowledge Handover`}>
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Knowledge Handover
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          {repo.name} · Technical context captured from pull request analyses
        </p>
      </div>

      <RepoTabs repoId={repo.id} active="handover" />

      <div className="glass-panel mt-7 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[740px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">RECORD</th>
              <th className="px-5 py-3">TITLE</th>
              <th className="px-5 py-3">PR</th>
              <th className="px-5 py-3">GAPS</th>
              <th className="px-5 py-3">BUGS</th>
              <th className="px-5 py-3">CREATED</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {HANDOVER_RECORDS.map((r) => (
              <tr key={r.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {r.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {r.title}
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
                  {r.createdDate}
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
