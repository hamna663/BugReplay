"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, ButtonLink, FilterSelect } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { useWorkspace } from "@/components/WorkspaceProvider";
import { statusBadgeStyle, type UserRole } from "@/lib/mock-data";

export default function UserManagementPage() {
  const { users, getUserTeams, canManageRoles, updateUserRole } = useWorkspace();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  const filtered = users.filter((u) => {
    const mSearch =
      !search.trim() ||
      `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase());
    const mRole = role === "ALL" || u.role === role;
    const mStatus = status === "ALL" || u.status === status;
    return mSearch && mRole && mStatus;
  });

  return (
    <AppShell breadcrumb="Admin / Users">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            User Management
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            View, edit and manage every account
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/teams" variant="primary" size="sm">
            Teams &amp; Add Users
          </ButtonLink>
          <ButtonLink href="/admin/roles" variant="ghost" size="sm">
            Roles &amp; Permissions
          </ButtonLink>
          <ButtonLink href="/admin/logs" variant="ghost" size="sm">
            System Logs
          </ButtonLink>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Role"
          value={role}
          options={["ADMINISTRATOR", "MANAGER", "DEVELOPER", "VIEWER"]}
          onChange={setRole}
        />
        <FilterSelect
          label="Account status"
          value={status}
          options={["ACTIVE", "PENDING", "DEACTIVATED"]}
          onChange={setStatus}
        />
      </div>

      <div className="glass-panel mt-6 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[780px] text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              <th className="px-5 py-3">NAME</th>
              <th className="px-5 py-3">EMAIL</th>
              <th className="px-5 py-3">ROLE</th>
              <th className="px-5 py-3">TEAMS</th>
              <th className="px-5 py-3">STATUS</th>
              <th className="px-5 py-3">REGISTERED</th>
              <th className="px-5 py-3">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
            {filtered.map((u) => {
              const memberTeams = getUserTeams(u.id);
              return (
                <tr key={u.id} className="hover:bg-[var(--surface-subtle)]">
                  <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                    {u.name}
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    {u.email}
                  </td>
                  <td className="px-5 py-3.5">
                    {canManageRoles ? (
                      <select
                        aria-label={`Role for ${u.name}`}
                        value={u.role}
                        onChange={(e) =>
                          updateUserRole(u.id, e.target.value as UserRole)
                        }
                        className="h-8 cursor-pointer rounded-lg border border-[var(--border-card)] bg-[var(--surface-input)] px-2 font-mono text-[11px] font-medium text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                      >
                        {(
                          [
                            "ADMINISTRATOR",
                            "MANAGER",
                            "DEVELOPER",
                            "VIEWER",
                          ] as UserRole[]
                        ).map((r) => (
                          <option
                            key={r}
                            value={r}
                            className="bg-[#0b1120] text-white"
                          >
                            {r}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <Badge style={statusBadgeStyle(u.role)}>{u.role}</Badge>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {memberTeams.length > 0 ? (
                        memberTeams.map((t) => (
                          <Link
                            key={t.id}
                            href={`/teams/${t.id}`}
                            className="rounded-full border border-[var(--border-card)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-primary)] hover:border-[#22d3ee]"
                          >
                            {t.name}
                          </Link>
                        ))
                      ) : (
                        <span className="text-[12px] text-[var(--text-muted)]">
                          No teams
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge style={statusBadgeStyle(u.status)}>{u.status}</Badge>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                    {u.registered}
                  </td>
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                    >
                      <span>View</span>
                      <Icon name="arrow" size={14} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
