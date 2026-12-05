"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  FilterSelect,
  IconTile,
  InputField,
  StatCard,
  type AccentTone,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { useWorkspace } from "@/components/WorkspaceProvider";
import {
  REPOSITORIES,
  statusBadgeStyle,
  type TeamMember,
  type UserRole,
} from "@/lib/mock-data";

const TONE_BAR: Record<AccentTone, string> = {
  cyan: "linear-gradient(90deg, #06b6d4 0%, #22d3ee 55%, #3b82f6 100%)",
  blue: "linear-gradient(90deg, #2563eb 0%, #3b82f6 55%, #6366f1 100%)",
  teal: "linear-gradient(90deg, #0f9488 0%, #14b8a6 55%, #22d3ee 100%)",
  pink: "linear-gradient(90deg, #ec4899 0%, #f43f5e 55%, #a855f7 100%)",
  violet: "linear-gradient(90deg, #7c3aed 0%, #a855f7 55%, #ec4899 100%)",
  amber: "linear-gradient(90deg, #f59e0b 0%, #fb923c 55%, #ec4899 100%)",
};

const TONE_OPTIONS: AccentTone[] = ["cyan", "blue", "violet", "teal", "pink", "amber"];
const ROLE_OPTIONS: UserRole[] = ["MANAGER", "DEVELOPER", "VIEWER", "ADMINISTRATOR"];

export default function TeamsPage() {
  const {
    users,
    teams,
    actingRole,
    setActingRole,
    canManageTeamsAndUsers,
    canManageRoles,
    addUser,
    updateUserRole,
    updateUserStatus,
    createTeam,
    toggleUserTeam,
    updateTeamMemberRole,
    getUserTeams,
    getUserMemberships,
  } = useWorkspace();

  const [activeTab, setActiveTab] = useState<"teams" | "people">("teams");
  const [toast, setToast] = useState("");

  // Create team form state (each selected member holds strictly 1 role in this team)
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamDesc, setTeamDesc] = useState("");
  const [teamTone, setTeamTone] = useState<AccentTone>("cyan");
  const [teamLeadId, setTeamLeadId] = useState(users[0]?.id ?? "alex-morgan");
  const [selectedTeamMembers, setSelectedTeamMembers] = useState<TeamMember[]>([
    { userId: "alex-morgan", role: "MANAGER" },
    { userId: "priya-shah", role: "DEVELOPER" },
  ]);
  const [selectedTeamRepos, setSelectedTeamRepos] = useState<string[]>(["frontend-app"]);
  const [teamErr, setTeamErr] = useState("");

  // Add user form state (per-team role assignment: 1 role per team)
  const [showAddUser, setShowAddUser] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("DEVELOPER");
  const [newUserTeamRoles, setNewUserTeamRoles] = useState<
    Record<string, UserRole>
  >({
    [teams[0]?.id ?? "platform-core"]: "DEVELOPER",
  });
  const [userErr, setUserErr] = useState("");

  // People directory filters
  const [peopleSearch, setPeopleSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [teamFilter, setTeamFilter] = useState("ALL");

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const multiTeamCount = users.filter((u) => getUserTeams(u.id).length > 1).length;
  const managerCount = users.filter((u) => u.role === "MANAGER").length;

  const assignableRoles: UserRole[] =
    actingRole === "ADMINISTRATOR"
      ? ["ADMINISTRATOR", "MANAGER", "DEVELOPER", "VIEWER"]
      : ["MANAGER", "DEVELOPER", "VIEWER"];

  const toggleDraftTeamMember = (userId: string, defaultRole: UserRole) => {
    setSelectedTeamMembers((prev) =>
      prev.some((m) => m.userId === userId)
        ? prev.filter((m) => m.userId !== userId)
        : [
            ...prev,
            {
              userId,
              role:
                userId === teamLeadId
                  ? "MANAGER"
                  : defaultRole === "ADMINISTRATOR"
                    ? "MANAGER"
                    : defaultRole,
            },
          ]
    );
  };

  const updateDraftTeamMemberRole = (userId: string, role: UserRole) => {
    setSelectedTeamMembers((prev) =>
      prev.map((m) => (m.userId === userId ? { ...m, role } : m))
    );
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    setTeamErr("");
    if (!teamName.trim()) {
      setTeamErr("Enter a team name.");
      return;
    }
    const created = createTeam({
      name: teamName,
      description:
        teamDesc.trim() ||
        "Collaborative engineering squad analyzing PRs and reproducing bugs.",
      tone: teamTone,
      leadId: teamLeadId,
      members: selectedTeamMembers,
      repoIds: selectedTeamRepos,
    });
    setTeamName("");
    setTeamDesc("");
    setShowCreateTeam(false);
    showToastMsg(`Created team "${created.name}".`);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserErr("");
    if (!newName.trim()) {
      setUserErr("Please enter the person's full name.");
      return;
    }
    if (!newEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())) {
      setUserErr("Please enter a valid email address.");
      return;
    }
    const teamAssignments = Object.entries(newUserTeamRoles).map(
      ([teamId, role]) => ({ teamId, role })
    );
    const created = addUser({
      name: newName,
      email: newEmail,
      role: newRole,
      teamAssignments,
    });
    setNewName("");
    setNewEmail("");
    setNewRole("DEVELOPER");
    setShowAddUser(false);
    showToastMsg(
      `Added ${created.name} (${created.role}) across ${teamAssignments.length} team(s).`
    );
  };

  const filteredUsers = users.filter((u) => {
    const q = peopleSearch.trim().toLowerCase();
    const matchesSearch =
      !q || `${u.name} ${u.email} ${u.username}`.toLowerCase().includes(q);
    const memberships = getUserMemberships(u.id);
    const matchesRole =
      roleFilter === "ALL" ||
      u.role === roleFilter ||
      memberships.some((m) => m.role === roleFilter);
    const matchesTeam =
      teamFilter === "ALL" || memberships.some((m) => m.team.name === teamFilter);
    return matchesSearch && matchesRole && matchesTeam;
  });

  return (
    <AppShell breadcrumb="Teams">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Teams &amp; People
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            A person can join multiple teams and holds 1 role in each team
          </p>
        </div>

        {canManageTeamsAndUsers && (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              iconLeft="user"
              onClick={() => {
                setActiveTab("people");
                setShowAddUser((v) => !v);
              }}
            >
              Add User
            </Button>
            <Button
              variant="primary"
              size="sm"
              iconLeft="plus"
              onClick={() => {
                setActiveTab("teams");
                setShowCreateTeam((v) => !v);
              }}
            >
              Create Team
            </Button>
          </div>
        )}
      </div>

      {/* Acting Role Bar */}
      <div className="glass-panel mt-6 flex flex-col justify-between gap-4 rounded-[20px] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <IconTile
            icon={canManageTeamsAndUsers ? "shield" : "code"}
            size="sm"
            tone={
              actingRole === "MANAGER"
                ? "pink"
                : actingRole === "ADMINISTRATOR"
                  ? "teal"
                  : "blue"
            }
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                Active Role View:
              </span>
              <Badge style={statusBadgeStyle(actingRole)}>{actingRole}</Badge>
            </div>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
              {actingRole === "MANAGER"
                ? "Manager has full Developer capabilities plus creating teams, adding users, and assigning each user's 1 role per team."
                : actingRole === "ADMINISTRATOR"
                  ? "Administrator has full platform, team, and role management access."
                  : actingRole === "DEVELOPER"
                    ? "Developer can analyze PRs, run tests, and view teams, but cannot manage user roles or add members."
                    : "Viewer has read-only access to dashboards, bug reports, and team rosters."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {ROLE_OPTIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setActingRole(r)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                actingRole === r
                  ? "btn-primary-gradient border-white/30 text-white"
                  : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:border-[#22d3ee]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {toast && (
        <div className="mt-5 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
          {toast}
        </div>
      )}

      {/* KPI Row */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="users" value={teams.length} label="TEAMS" tone="cyan" />
        <StatCard icon="user" value={users.length} label="TOTAL MEMBERS" tone="blue" />
        <StatCard
          icon="layers"
          value={multiTeamCount}
          label="MULTI-TEAM MEMBERS"
          tone="violet"
        />
        <StatCard icon="shield" value={managerCount} label="MANAGERS" tone="pink" />
      </div>

      {/* Tabs */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("teams")}
            className={`cursor-pointer rounded-xl px-4 py-2 text-[14px] font-medium transition-all ${
              activeTab === "teams"
                ? "btn-primary-gradient text-white"
                : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
            }`}
          >
            Teams ({teams.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("people")}
            className={`cursor-pointer rounded-xl px-4 py-2 text-[14px] font-medium transition-all ${
              activeTab === "people"
                ? "btn-primary-gradient text-white"
                : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
            }`}
          >
            People &amp; Roles ({users.length})
          </button>
        </div>

        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          1 role per user in each team · multiple teams per user
        </span>
      </div>

      {/* TAB 1: TEAMS */}
      {activeTab === "teams" && (
        <div className="mt-6 space-y-6">
          {showCreateTeam && canManageTeamsAndUsers && (
            <form
              onSubmit={handleCreateTeam}
              className="glass-panel rounded-[20px] p-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Create New Team
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCreateTeam(false)}
                  className="cursor-pointer text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Close
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <InputField
                  label="Team Name"
                  icon="users"
                  placeholder="e.g. QA Automation"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  error={teamErr}
                />
                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Team Lead
                  </span>
                  <select
                    value={teamLeadId}
                    onChange={(e) => setTeamLeadId(e.target.value)}
                    className="h-[46px] rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 text-[14px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                  >
                    {users.map((u) => (
                      <option key={u.id} value={u.id} className="bg-[#0b1120] text-white">
                        {u.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-4">
                <InputField
                  label="Description"
                  icon="doc"
                  placeholder="Focus areas, services, and testing responsibilities"
                  value={teamDesc}
                  onChange={(e) => setTeamDesc(e.target.value)}
                />
              </div>

              <div className="mt-4">
                <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Team Color Accent
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TONE_OPTIONS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTeamTone(t)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-[11px] uppercase transition-all ${
                        teamTone === t
                          ? "border-[#22d3ee] bg-[var(--surface-pill)] text-[var(--text-primary)]"
                          : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: TONE_BAR[t] }}
                      />
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Members &amp; Role in This Team (1 role per user)
                  </div>
                  <div className="mt-2 space-y-2">
                    {users.map((u) => {
                      const entry = selectedTeamMembers.find(
                        (m) => m.userId === u.id
                      );
                      const count = getUserTeams(u.id).length;
                      return (
                        <div
                          key={u.id}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[12px] ${
                            entry
                              ? "border-[#22d3ee]/60 bg-[#06b6d4]/12 text-[var(--text-primary)]"
                              : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleDraftTeamMember(u.id, u.role)}
                            className="flex flex-1 cursor-pointer items-center gap-2 text-left font-medium"
                          >
                            <span>{entry ? "✓" : "+"}</span>
                            <span>{u.name}</span>
                            {count > 0 && (
                              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                                ({count} teams)
                              </span>
                            )}
                          </button>
                          {entry && (
                            <select
                              aria-label={`Team role for ${u.name}`}
                              value={entry.role}
                              onChange={(e) =>
                                updateDraftTeamMemberRole(
                                  u.id,
                                  e.target.value as UserRole
                                )
                              }
                              className="h-7 cursor-pointer rounded-lg border border-[var(--border-card)] bg-[var(--surface-input)] px-2 font-mono text-[11px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                            >
                              {assignableRoles.map((r) => (
                                <option
                                  key={r}
                                  value={r}
                                  className="bg-[#0b1120] text-white"
                                >
                                  {r}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Assign Repositories
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {REPOSITORIES.map((repo) => {
                      const active = selectedTeamRepos.includes(repo.id);
                      return (
                        <button
                          key={repo.id}
                          type="button"
                          onClick={() =>
                            setSelectedTeamRepos((prev) =>
                              prev.includes(repo.id)
                                ? prev.filter((id) => id !== repo.id)
                                : [...prev, repo.id]
                            )
                          }
                          className={`cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[12px] transition-all ${
                            active
                              ? "border-[#a855f7] bg-[#7c3aed]/20 text-[var(--text-primary)]"
                              : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          {repo.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Button type="submit" variant="primary" size="sm">
                  Create Team
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCreateTeam(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {/* Teams Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => {
              const memberEntries = team.members
                .map((m) => {
                  const user = users.find((u) => u.id === m.userId);
                  return user ? { user, role: m.role } : null;
                })
                .filter(
                  (item): item is { user: (typeof users)[number]; role: UserRole } =>
                    item !== null
                );
              const lead = users.find((u) => u.id === team.leadId);
              const leadTeamRole = team.members.find(
                (m) => m.userId === team.leadId
              )?.role;

              return (
                <div
                  key={team.id}
                  className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                    style={{ background: TONE_BAR[team.tone] }}
                  />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <IconTile icon="users" size="md" tone={team.tone} />
                      <Badge style="blue">{memberEntries.length} MEMBERS</Badge>
                    </div>

                    <h2 className="mt-4 font-display text-[20px] font-bold text-[var(--text-primary)]">
                      {team.name}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                      {team.description}
                    </p>

                    {lead && (
                      <div className="mt-4 flex items-center gap-2 text-[12px] text-[var(--text-secondary)]">
                        <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          Lead:
                        </span>
                        <span className="font-medium text-[var(--text-primary)]">
                          {lead.name}
                        </span>
                        <Badge style={statusBadgeStyle(leadTeamRole ?? lead.role)}>
                          {leadTeamRole ?? lead.role}
                        </Badge>
                      </div>
                    )}

                    {/* Repositories */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {team.repoIds.map((repoId) => (
                        <span
                          key={repoId}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {repoId}
                        </span>
                      ))}
                    </div>

                    {/* Members & their 1 role in this team */}
                    <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Members (1 role each)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {memberEntries.map(({ user, role }) => {
                          const totalTeams = getUserTeams(user.id).length;
                          return (
                            <span
                              key={user.id}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--surface-input)] px-2.5 py-1 text-[12px] text-[var(--text-primary)]"
                            >
                              <span>{user.name}</span>
                              <span className="font-mono text-[10px] text-[#22d3ee]">
                                {role}
                              </span>
                              {totalTeams > 1 && (
                                <span
                                  title={`Member of ${totalTeams} teams`}
                                  className="rounded-full bg-[#7c3aed]/25 px-1.5 py-0.5 font-mono text-[10px] text-[#c084fc]"
                                >
                                  {totalTeams}T
                                </span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Created {team.createdAt}
                    </span>
                    <Link
                      href={`/teams/${team.id}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#22d3ee] transition-colors hover:underline"
                    >
                      <span>
                        {canManageTeamsAndUsers ? "Manage Team" : "View Team"}
                      </span>
                      <Icon name="arrow" size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PEOPLE & ROLES */}
      {activeTab === "people" && (
        <div className="mt-6 space-y-6">
          {showAddUser && canManageTeamsAndUsers && (
            <form
              onSubmit={handleAddUser}
              className="glass-panel rounded-[20px] p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                    Add New Team Member
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                    Add a person and assign them 1 role per team across one or more
                    teams.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddUser(false)}
                  className="cursor-pointer text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  Close
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                <InputField
                  label="Full Name"
                  icon="user"
                  placeholder="Elena Rostova"
                  value={newName}
                  onChange={(e) => {
                    setNewName(e.target.value);
                    setUserErr("");
                  }}
                />
                <InputField
                  label="Work Email"
                  type="email"
                  icon="mail"
                  placeholder="elena@example.com"
                  value={newEmail}
                  onChange={(e) => {
                    setNewEmail(e.target.value);
                    setUserErr("");
                  }}
                />
                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Default User Role
                  </span>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
                    className="h-[46px] rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 text-[14px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                  >
                    {assignableRoles.map((r) => (
                      <option key={r} value={r} className="bg-[#0b1120] text-white">
                        {r}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-4">
                <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Assign to Teams &amp; Pick 1 Role Per Team
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {teams.map((t) => {
                    const assignedRole = newUserTeamRoles[t.id];
                    const selected = Boolean(assignedRole);
                    return (
                      <div
                        key={t.id}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[12px] ${
                          selected
                            ? "border-[#22d3ee]/70 bg-[#06b6d4]/15 text-[var(--text-primary)]"
                            : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setNewUserTeamRoles((prev) => {
                              const next = { ...prev };
                              if (next[t.id]) {
                                delete next[t.id];
                              } else {
                                next[t.id] = newRole;
                              }
                              return next;
                            })
                          }
                          className="flex flex-1 cursor-pointer items-center gap-2 text-left font-medium"
                        >
                          <span>{selected ? "✓" : "+"}</span>
                          <span>{t.name}</span>
                        </button>
                        {selected && (
                          <select
                            aria-label={`Role for new user in ${t.name}`}
                            value={assignedRole}
                            onChange={(e) =>
                              setNewUserTeamRoles((prev) => ({
                                ...prev,
                                [t.id]: e.target.value as UserRole,
                              }))
                            }
                            className="h-7 cursor-pointer rounded-lg border border-[var(--border-card)] bg-[var(--surface-input)] px-2 font-mono text-[11px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                          >
                            {assignableRoles.map((r) => (
                              <option
                                key={r}
                                value={r}
                                className="bg-[#0b1120] text-white"
                              >
                                {r}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {userErr && (
                <p className="mt-3 text-[13px] font-medium text-[#ff5c8a]" role="alert">
                  {userErr}
                </p>
              )}

              <div className="mt-5 flex gap-3">
                <Button type="submit" variant="primary" size="sm">
                  Add User &amp; Assign Teams
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAddUser(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[300px]">
              <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
              <input
                type="search"
                value={peopleSearch}
                onChange={(e) => setPeopleSearch(e.target.value)}
                placeholder="Search people by name or email…"
                className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
            </div>
            <FilterSelect
              label="Role"
              value={roleFilter}
              options={ROLE_OPTIONS}
              onChange={setRoleFilter}
            />
            <FilterSelect
              label="Team"
              value={teamFilter}
              options={teams.map((t) => t.name)}
              onChange={setTeamFilter}
            />
          </div>

          {/* People & Role Matrix */}
          <div className="space-y-4">
            {filteredUsers.map((user) => {
              const memberships = getUserMemberships(user.id);
              const canEditThisRole =
                canManageRoles &&
                (actingRole === "ADMINISTRATOR" || user.role !== "ADMINISTRATOR");

              return (
                <div
                  key={user.id}
                  className="glass-panel flex flex-col justify-between gap-5 rounded-[20px] p-5 lg:flex-row lg:items-center"
                >
                  <div className="flex items-start gap-4">
                    <IconTile
                      icon="user"
                      size="md"
                      tone={
                        user.role === "MANAGER"
                          ? "pink"
                          : user.role === "ADMINISTRATOR"
                            ? "teal"
                            : user.role === "DEVELOPER"
                              ? "blue"
                              : "amber"
                      }
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/admin/users/${user.id}`}
                          className="font-display text-[17px] font-bold text-[var(--text-primary)] hover:text-[#22d3ee]"
                        >
                          {user.name}
                        </Link>
                        <Badge style={statusBadgeStyle(user.status)}>
                          {user.status}
                        </Badge>
                        {memberships.length > 1 && (
                          <Badge style="blue">
                            {memberships.length} TEAMS
                          </Badge>
                        )}
                      </div>
                      <div className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                        {user.username} · {user.email}
                      </div>

                      {/* Multi-team memberships with 1 role per team */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Team Roles (1 per team):
                        </span>
                        {teams.map((t) => {
                          const entry = t.members.find(
                            (m) => m.userId === user.id
                          );
                          const inTeam = Boolean(entry);
                          if (!inTeam && !canManageTeamsAndUsers) return null;

                          return (
                            <div
                              key={t.id}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                                inTeam
                                  ? "border-[#22d3ee]/70 bg-[#06b6d4]/15 text-[var(--text-primary)]"
                                  : "border-dashed border-[var(--border-card)] text-[var(--text-muted)] hover:border-[#22d3ee]/50 hover:text-[var(--text-secondary)]"
                              }`}
                            >
                              {canManageTeamsAndUsers ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    toggleUserTeam(user.id, t.id, user.role);
                                    showToastMsg(
                                      inTeam
                                        ? `Removed ${user.name} from ${t.name}.`
                                        : `Added ${user.name} to ${t.name} as ${user.role}.`
                                    );
                                  }}
                                  className="cursor-pointer font-medium"
                                  title={
                                    inTeam
                                      ? `Remove ${user.name} from ${t.name}`
                                      : `Add ${user.name} to ${t.name}`
                                  }
                                >
                                  {inTeam ? "✓ " : "+ "}
                                  {t.name}
                                </button>
                              ) : (
                                <span>{t.name}</span>
                              )}

                              {inTeam && entry && (
                                canEditThisRole ? (
                                  <select
                                    aria-label={`${user.name} role in ${t.name}`}
                                    value={entry.role}
                                    onChange={(e) => {
                                      const nextRole = e.target.value as UserRole;
                                      updateTeamMemberRole(t.id, user.id, nextRole);
                                      showToastMsg(
                                        `${user.name} is now ${nextRole} in ${t.name}.`
                                      );
                                    }}
                                    className="cursor-pointer rounded-md border border-[var(--border-card)] bg-[var(--surface-input)] px-1.5 py-0.5 font-mono text-[10px] text-[#22d3ee] focus:outline-none"
                                  >
                                    {assignableRoles.map((r) => (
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
                                  <span className="font-mono text-[10px] text-[#22d3ee]">
                                    {entry.role}
                                  </span>
                                )
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Global Role & Account Status Controls */}
                  <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                    {canEditThisRole ? (
                      <label className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Default Role
                        </span>
                        <select
                          aria-label={`Change default role for ${user.name}`}
                          value={user.role}
                          onChange={(e) => {
                            const nextRole = e.target.value as UserRole;
                            updateUserRole(user.id, nextRole);
                            showToastMsg(
                              `Updated ${user.name}'s default role to ${nextRole}.`
                            );
                          }}
                          className="h-9 cursor-pointer rounded-xl border border-[var(--border-card)] bg-[var(--surface-input)] px-3 font-mono text-[12px] font-medium text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                        >
                          {assignableRoles.map((r) => (
                            <option key={r} value={r} className="bg-[#0b1120] text-white">
                              {r}
                            </option>
                          ))}
                        </select>
                      </label>
                    ) : (
                      <Badge style={statusBadgeStyle(user.role)}>{user.role}</Badge>
                    )}

                    {canManageTeamsAndUsers && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          const nextStatus =
                            user.status === "ACTIVE" ? "DEACTIVATED" : "ACTIVE";
                          updateUserStatus(user.id, nextStatus);
                          showToastMsg(`${user.name} is now ${nextStatus}.`);
                        }}
                      >
                        {user.status === "ACTIVE" ? "Deactivate" : "Activate"}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AppShell>
  );
}
