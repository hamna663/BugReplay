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
import { ADMIN_USERS, statusBadgeStyle } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  return (
    <AppShell breadcrumb="Admin">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Platform-wide overview for administrators
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/admin/logs" variant="ghost" size="sm">
            View Logs
          </ButtonLink>
          <ButtonLink href="/admin/roles" variant="ghost" size="sm">
            Roles &amp; Permissions
          </ButtonLink>
          <ButtonLink href="/admin/users" variant="primary" size="sm" iconRight="arrow">
            Manage Users
          </ButtonLink>
        </div>
      </div>

      {/* 6 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <StatCard icon="users" value={128} label="TOTAL USERS" tone="cyan" />
        <StatCard icon="shield" value={3} label="ADMINISTRATORS" tone="violet" />
        <StatCard icon="code" value={96} label="DEVELOPERS" tone="blue" />
        <StatCard icon="eye" value={29} label="VIEWERS" tone="teal" />
        <StatCard icon="folder" value={212} label="CONNECTED REPOS" tone="amber" />
        <StatCard icon="activity" value="1,084" label="ANALYSIS SESSIONS" tone="pink" />
      </div>

      {/* Middle & Bottom Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                Recent User Registrations
              </h2>
              <Link
                href="/admin/users"
                className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#22d3ee]"
              >
                VIEW ALL
              </Link>
            </div>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-card)]">
              <table className="w-full min-w-[540px] text-left">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <th className="px-4 py-3">NAME</th>
                    <th className="px-4 py-3">EMAIL</th>
                    <th className="px-4 py-3">ROLE</th>
                    <th className="px-4 py-3">REGISTERED</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
                  {ADMIN_USERS.slice(1, 4).map((u) => (
                    <tr key={u.id} className="hover:bg-[var(--surface-subtle)]">
                      <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">
                        <Link href={`/admin/users/${u.id}`} className="hover:text-[#22d3ee]">
                          {u.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                        {u.email}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge style={statusBadgeStyle(u.role)}>{u.role}</Badge>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                        {u.registered}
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
                Recent Analysis Sessions
              </h2>
              <Link
                href="/analysis-history"
                className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] hover:text-[#22d3ee]"
              >
                VIEW ALL
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {[
                {
                  title: "A-102 · frontend-app · PR #24",
                  sub: "5 gaps · 2 bugs",
                  href: "/repositories/frontend-app/pull-requests/24/analysis",
                },
                {
                  title: "A-101 · backend-api · PR #21",
                  sub: "7 gaps · 1 bug",
                  href: "/repositories/backend-api/pull-requests/21/analysis",
                },
              ].map((s) => (
                <Link
                  key={s.title}
                  href={s.href}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[#22d3ee]"
                >
                  <div className="flex items-center gap-3.5">
                    <IconTile icon="activity" size="sm" tone="blue" />
                    <div>
                      <div className="text-[14px] font-medium text-[var(--text-primary)]">
                        {s.title}
                      </div>
                      <div className="text-[12px] text-[var(--text-secondary)]">
                        {s.sub}
                      </div>
                    </div>
                  </div>
                  <Badge style="solid">COMPLETED</Badge>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Account Status Summary
            </h2>
            <div className="mt-5 space-y-4">
              {[
                { label: "Active", count: 113, max: 128, tone: "teal" as const },
                { label: "Pending", count: 10, max: 128, tone: "amber" as const },
                { label: "Deactivated", count: 5, max: 128, tone: "pink" as const },
              ].map((r) => (
                <div
                  key={r.label}
                  className="grid grid-cols-[80px_1fr_32px] items-center gap-3"
                >
                  <span className="text-[13px] text-[var(--text-secondary)]">
                    {r.label}
                  </span>
                  <ProgressBar value={r.count} max={r.max} tone={r.tone} />
                  <span className="text-right font-mono text-[13px] text-[var(--text-primary)]">
                    {r.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Recent System Activity
            </h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  icon: "github" as const,
                  title: "Repository connected",
                  sub: "alexm · 3 min ago",
                },
                {
                  icon: "play" as const,
                  title: "Test execution",
                  sub: "priya · 12 min ago",
                },
                {
                  icon: "user" as const,
                  title: "New registration",
                  sub: "sam · 1 hour ago",
                },
              ].map((a) => (
                <div
                  key={a.title}
                  className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
                >
                  <IconTile icon={a.icon} size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {a.title}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      {a.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
