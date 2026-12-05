"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, FilterSelect } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import { SYSTEM_LOGS, statusBadgeStyle } from "@/lib/mock-data";

export default function SystemLogsPage() {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [exportOpen, setExportOpen] = useState(false);

  const filtered = SYSTEM_LOGS.filter((l) => {
    const mSearch =
      !search.trim() ||
      `${l.id} ${l.activity} ${l.relatedEntity} ${l.user}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mUser = user === "ALL" || l.user === user;
    const mStatus = status === "ALL" || l.status === status;
    return mSearch && mUser && mStatus;
  });

  return (
    <AppShell breadcrumb="Admin / Logs">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            System Activity
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Audit trail of user and system events
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
          Export Logs
        </Button>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search logs…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="User"
          value={user}
          options={["alexm", "priya", "sam", "jordan", "system"]}
          onChange={setUser}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={["SUCCESS", "ERROR"]}
          onChange={setStatus}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">ID</th>
              <th className="px-5 py-3">ACTIVITY</th>
              <th className="px-5 py-3">USER</th>
              <th className="px-5 py-3">RELATED ENTITY</th>
              <th className="px-5 py-3">DATE &amp; TIME</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">DETAILS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((l) => (
              <tr key={l.id} className="hover:bg-[var(--surface-subtle)]">
                <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                  {l.id}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {l.activity}
                </td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                  {l.user}
                </td>
                <td className="px-5 py-3.5 font-mono text-[13px] text-[var(--text-secondary)]">
                  {l.relatedEntity}
                </td>
                <td className="px-5 py-3.5 font-mono text-[13px] text-[var(--text-secondary)]">
                  {l.dateTime}
                </td>
                <td className="px-5 py-3.5">
                  <Badge style={statusBadgeStyle(l.status)}>{l.status}</Badge>
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)]">
                    <span>Open</span>
                    <Icon name="arrow" size={14} />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ExportReportModal
        open={exportOpen}
        title="Export System Logs"
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
