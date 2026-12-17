"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, IconTile } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { useWorkspace } from "@/components/WorkspaceProvider";
import { statusBadgeStyle, TeamMember, type UserRole } from "@/lib/mock-data";

export default function UserDetailsPage() {
  const params = useParams<{ userId: string }>();
  const userId = params?.userId || "alex-morgan";
  const {
    users,
    teams,
    canManageRoles,
    canManageTeamsAndUsers,
    updateUserRole,
    updateUserStatus,
    toggleUserTeam,
    getUserTeams,
  } = useWorkspace();

  const user = users.find((u) => u.id === userId) ?? users[0];
  const userTeams = getUserTeams(user.id);

  const cycleRole = () => {
    const order: UserRole[] = [
      "MANAGER",
      "DEVELOPER",
      "VIEWER",
      "ADMINISTRATOR",
    ];
    const next = order[(order.indexOf(user.role) + 1) % order.length];
    updateUserRole(user.id, next);
  };

  return (
    <AppShell breadcrumb={`Admin / Users / ${user.name}`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            {user.name}
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            {user.email} · Registered {user.registeredFull}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {canManageRoles && (
            <Button variant="ghost" size="sm" onClick={cycleRole}>
              Cycle Role
            </Button>
          )}
          {canManageTeamsAndUsers && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                updateUserStatus(
                  user.id,
                  user.status === "ACTIVE" ? "DEACTIVATED" : "ACTIVE",
                )
              }
            >
              {user.status === "ACTIVE"
                ? "Deactivate Account"
                : "Activate Account"}
            </Button>
          )}
          <Link
            href="/teams"
            className="btn-primary-gradient inline-flex h-[41px] items-center rounded-[10px] px-4 text-[14px] font-medium"
          >
            Manage in Teams
          </Link>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Profile Information */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-5 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Profile Information
          </h2>
          <div className="mt-5 flex justify-center">
            <div className="icon-tile-gradient flex h-24 w-24 items-center justify-center rounded-full">
              <Icon name="user" size={44} />
            </div>
          </div>

          <div className="mt-6 space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Email</span>
              <span className="text-[var(--text-primary)]">{user.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Role</span>
              {canManageRoles ? (
                <select
                  aria-label="User role"
                  value={user.role}
                  onChange={(e) =>
                    updateUserRole(user.id, e.target.value as UserRole)
                  }
                  className="h-8 cursor-pointer rounded-lg border border-[var(--border-card)] bg-[var(--surface-input)] px-2.5 font-mono text-[11px] font-medium text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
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
                <Badge style={statusBadgeStyle(user.role)}>{user.role}</Badge>
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Account status
              </span>
              <Badge style={statusBadgeStyle(user.status)}>{user.status}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Registered</span>
              <span className="text-[var(--text-primary)]">
                {user.registeredFull}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Teams Count</span>
              <Badge style="blue">{userTeams.length} TEAMS</Badge>
            </div>
          </div>
        </div>

        {/* Right Teams, Repositories & Recent Activity */}
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Team Memberships
                </h2>
                <p className="mt-0.5 text-[13px] text-(--text-secondary)">
                  A person can belong to multiple teams simultaneously.
                </p>
              </div>
              <Badge style="blue">{userTeams.length} ASSIGNED</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {teams.map((t) => {
                const active = t.members.includes({
                  userId: user.id,
                  role: user.role,
                } as TeamMember);
                return canManageTeamsAndUsers ? (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleUserTeam(user.id, t.id)}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-all ${
                      active
                        ? "border-[#22d3ee] bg-[#06b6d4]/20 text-[var(--text-primary)]"
                        : "border-dashed border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:border-[#22d3ee]/50"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {t.name}
                  </button>
                ) : (
                  active && (
                    <Link
                      key={t.id}
                      href={`/teams/${t.id}`}
                      className="rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] hover:border-[#22d3ee]"
                    >
                      {t.name}
                    </Link>
                  )
                );
              })}
            </div>
          </div>
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Connected Repositories
            </h2>
            <div className="mt-4 space-y-3">
              {[
                { name: "frontend-app", sub: "JavaScript · Connected" },
                { name: "auth-service", sub: "Python · Connected" },
              ].map((repo) => (
                <div
                  key={repo.name}
                  className="flex items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <IconTile icon="folder" size="sm" />
                    <div>
                      <div className="text-[14px] font-medium text-[var(--text-primary)]">
                        {repo.name}
                      </div>
                      <div className="text-[12px] text-[var(--text-secondary)]">
                        {repo.sub}
                      </div>
                    </div>
                  </div>
                  <Badge style="solid">ACTIVE</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Recent Activity
            </h2>
            <div className="mt-4 space-y-3">
              {[
                {
                  icon: "activity" as const,
                  title: "Analyzed PR #24",
                  sub: "frontend-app · 2 days ago",
                },
                {
                  icon: "play" as const,
                  title: "Executed 12 tests",
                  sub: "frontend-app · 2 days ago",
                },
                {
                  icon: "github" as const,
                  title: "Connected auth-service",
                  sub: "3 days ago",
                },
              ].map((act) => (
                <div
                  key={act.title}
                  className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
                >
                  <IconTile icon={act.icon} size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {act.title}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      {act.sub}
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
