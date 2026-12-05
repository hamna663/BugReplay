"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  IconTile,
  InputField,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { useWorkspace } from "@/components/WorkspaceProvider";
import {
  REPOSITORIES,
  statusBadgeStyle,
  type UserRole,
} from "@/lib/mock-data";

export default function TeamDetailPage() {
  const params = useParams<{ teamId: string }>();
  const teamId = params?.teamId || "platform-core";

  const {
    users,
    teams,
    actingRole,
    canManageTeamsAndUsers,
    canManageRoles,
    addUser,
    updateTeam,
    addMemberToTeam,
    updateTeamMemberRole,
    removeMemberFromTeam,
    toggleTeamRepo,
    getUserMemberships,
  } = useWorkspace();

  const team = teams.find((t) => t.id === teamId) ?? teams[0];

  const memberEntries = team.members
    .map((m) => {
      const user = users.find((u) => u.id === m.userId);
      return user ? { user, role: m.role } : null;
    })
    .filter(
      (item): item is { user: (typeof users)[number]; role: UserRole } =>
        item !== null
    );

  const nonMembers = users.filter(
    (u) => !team.members.some((m) => m.userId === u.id)
  );

  const [selectedExistingUser, setSelectedExistingUser] = useState(
    nonMembers[0]?.id ?? ""
  );
  const [selectedExistingRole, setSelectedExistingRole] =
    useState<UserRole>("DEVELOPER");

  const [editingTeam, setEditingTeam] = useState(false);
  const [editName, setEditName] = useState(team.name);
  const [editDesc, setEditDesc] = useState(team.description);

  const [showInviteNew, setShowInviteNew] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<UserRole>("DEVELOPER");
  const [inviteErr, setInviteErr] = useState("");
  const [toast, setToast] = useState("");

  const assignableRoles: UserRole[] =
    actingRole === "ADMINISTRATOR"
      ? ["ADMINISTRATOR", "MANAGER", "DEVELOPER", "VIEWER"]
      : ["MANAGER", "DEVELOPER", "VIEWER"];

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const handleAddExisting = () => {
    const targetId = selectedExistingUser || nonMembers[0]?.id;
    if (!targetId) return;
    addMemberToTeam(team.id, targetId, selectedExistingRole);
    const addedUser = users.find((u) => u.id === targetId);
    const remaining = nonMembers.filter((u) => u.id !== targetId);
    setSelectedExistingUser(remaining[0]?.id ?? "");
    showToastMsg(
      `Added ${addedUser?.name ?? "member"} to ${team.name} as ${selectedExistingRole}.`
    );
  };

  const handleInviteNew = (e: React.FormEvent) => {
    e.preventDefault();
    setInviteErr("");
    if (!inviteName.trim()) {
      setInviteErr("Enter full name.");
      return;
    }
    if (
      !inviteEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())
    ) {
      setInviteErr("Enter a valid email address.");
      return;
    }
    const created = addUser({
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      teamAssignments: [{ teamId: team.id, role: inviteRole }],
    });
    setInviteName("");
    setInviteEmail("");
    setInviteRole("DEVELOPER");
    setShowInviteNew(false);
    showToastMsg(`Added ${created.name} (${inviteRole}) to ${team.name}.`);
  };

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    updateTeam(team.id, { name: editName, description: editDesc });
    setEditingTeam(false);
    showToastMsg("Team details updated.");
  };

  return (
    <AppShell breadcrumb={`Teams / ${team.name}`}>
      {/* Header Panel */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-[20px] p-6 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <IconTile icon="users" size="lg" tone={team.tone} />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-[26px] font-bold text-[var(--text-primary)]">
                {team.name}
              </h1>
              <Badge style="blue">{memberEntries.length} MEMBERS</Badge>
              <Badge style="solid">{team.repoIds.length} REPOSITORIES</Badge>
            </div>
            <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
              {team.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/teams" variant="ghost" size="sm">
            All Teams
          </ButtonLink>
          {canManageTeamsAndUsers && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setEditName(team.name);
                setEditDesc(team.description);
                setEditingTeam((v) => !v);
              }}
            >
              {editingTeam ? "Cancel Edit" : "Edit Team"}
            </Button>
          )}
        </div>
      </div>

      {toast && (
        <div className="mt-5 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
          {toast}
        </div>
      )}

      {editingTeam && canManageTeamsAndUsers && (
        <form
          onSubmit={handleSaveTeam}
          className="glass-panel mt-6 space-y-4 rounded-[20px] p-6"
        >
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Edit Team Information
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Team Name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
            <InputField
              label="Description"
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
            />
          </div>
          <Button type="submit" variant="primary" size="sm">
            Save Team Details
          </Button>
        </form>
      )}

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 cols: Members & Per-Team Roles */}
        <div className="space-y-6 lg:col-span-8">
          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Team Members &amp; Roles
                </h2>
                <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                  Each user has strictly 1 role in this team and may hold other roles
                  in other teams.
                </p>
              </div>
              {canManageTeamsAndUsers && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconLeft="plus"
                  onClick={() => setShowInviteNew((v) => !v)}
                >
                  Add New Person
                </Button>
              )}
            </div>

            {/* Add Existing Person Bar with Role Picker */}
            {canManageTeamsAndUsers && nonMembers.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                <select
                  aria-label="Select user to add to team"
                  value={selectedExistingUser || nonMembers[0]?.id}
                  onChange={(e) => setSelectedExistingUser(e.target.value)}
                  className="h-10 min-w-[200px] flex-1 cursor-pointer rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 text-[13px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                >
                  {nonMembers.map((u) => {
                    const existingTeams = getUserMemberships(u.id).length;
                    return (
                      <option
                        key={u.id}
                        value={u.id}
                        className="bg-[#0b1120] text-white"
                      >
                        {u.name}
                        {existingTeams > 0
                          ? ` (in ${existingTeams} other team${existingTeams > 1 ? "s" : ""})`
                          : ""}
                      </option>
                    );
                  })}
                </select>
                <select
                  aria-label="Role for user in this team"
                  value={selectedExistingRole}
                  onChange={(e) =>
                    setSelectedExistingRole(e.target.value as UserRole)
                  }
                  className="h-10 cursor-pointer rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3 font-mono text-[12px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                >
                  {assignableRoles.map((r) => (
                    <option key={r} value={r} className="bg-[#0b1120] text-white">
                      {r}
                    </option>
                  ))}
                </select>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleAddExisting}
                >
                  Add to {team.name}
                </Button>
              </div>
            )}

            {/* Add New Person Form */}
            {showInviteNew && canManageTeamsAndUsers && (
              <form
                onSubmit={handleInviteNew}
                className="mt-4 space-y-4 rounded-2xl border border-[#22d3ee]/35 bg-[var(--surface-subtle)] p-4"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <InputField
                    label="Full Name"
                    placeholder="Jordan Diaz"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                  />
                  <InputField
                    label="Email"
                    type="email"
                    placeholder="jordan.d@example.com"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                  />
                  <label className="flex flex-col gap-2">
                    <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                      Role in {team.name}
                    </span>
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as UserRole)}
                      className="h-[46px] rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3 text-[13px] text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
                    >
                      {assignableRoles.map((r) => (
                        <option key={r} value={r} className="bg-[#0b1120] text-white">
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                {inviteErr && (
                  <p className="text-[12px] font-medium text-[#ff5c8a]" role="alert">
                    {inviteErr}
                  </p>
                )}
                <div className="flex gap-2">
                  <Button type="submit" variant="primary" size="sm">
                    Create &amp; Add to Team
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowInviteNew(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {/* Members Roster */}
            <div className="mt-5 space-y-3">
              {memberEntries.map(({ user, role }) => {
                const otherMemberships = getUserMemberships(user.id).filter(
                  (m) => m.team.id !== team.id
                );
                const isLead = team.leadId === user.id;
                const canEditThisRole =
                  canManageRoles &&
                  (actingRole === "ADMINISTRATOR" || role !== "ADMINISTRATOR");

                return (
                  <div
                    key={user.id}
                    className="flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <IconTile
                        icon="user"
                        size="sm"
                        tone={
                          role === "MANAGER"
                            ? "pink"
                            : role === "ADMINISTRATOR"
                              ? "teal"
                              : "blue"
                        }
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/admin/users/${user.id}`}
                            className="text-[15px] font-semibold text-[var(--text-primary)] hover:text-[#22d3ee]"
                          >
                            {user.name}
                          </Link>
                          {isLead && <Badge style="solid">TEAM LEAD</Badge>}
                          <Badge style={statusBadgeStyle(user.status)}>
                            {user.status}
                          </Badge>
                        </div>
                        <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                          {user.email} · {user.username}
                        </div>
                        {otherMemberships.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              Also in:
                            </span>
                            {otherMemberships.map(({ team: ot, role: otRole }) => (
                              <Link
                                key={ot.id}
                                href={`/teams/${ot.id}`}
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--surface-input)] px-2 py-0.5 text-[11px] text-[var(--text-primary)] hover:border-[#22d3ee]"
                              >
                                <span>{ot.name}</span>
                                <span className="font-mono text-[10px] text-[#22d3ee]">
                                  ({otRole})
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      {canEditThisRole ? (
                        <label className="flex items-center gap-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            Team Role
                          </span>
                          <select
                            aria-label={`Role for ${user.name} in ${team.name}`}
                            value={role}
                            onChange={(e) => {
                              const nextRole = e.target.value as UserRole;
                              updateTeamMemberRole(team.id, user.id, nextRole);
                              showToastMsg(
                                `${user.name} is now ${nextRole} in ${team.name}.`
                              );
                            }}
                            className="h-9 cursor-pointer rounded-xl border border-[var(--border-card)] bg-[var(--surface-input)] px-3 font-mono text-[11px] font-medium text-[var(--text-primary)] focus:border-[#22d3ee] focus:outline-none"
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
                        </label>
                      ) : (
                        <Badge style={statusBadgeStyle(role)}>{role}</Badge>
                      )}

                      {canManageTeamsAndUsers && !isLead && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            updateTeam(team.id, { leadId: user.id });
                            showToastMsg(`${user.name} is now Team Lead.`);
                          }}
                        >
                          Make Lead
                        </Button>
                      )}

                      {canManageTeamsAndUsers && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            removeMemberFromTeam(team.id, user.id);
                            showToastMsg(
                              `Removed ${user.name} from ${team.name}.`
                            );
                          }}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Repositories + Manager Privileges */}
        <div className="space-y-6 lg:col-span-4">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Team Repositories
            </h2>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              {canManageTeamsAndUsers
                ? "Toggle repositories managed by this squad."
                : "Repositories assigned to this squad."}
            </p>
            <div className="mt-4 space-y-2.5">
              {REPOSITORIES.map((repo) => {
                const assigned = team.repoIds.includes(repo.id);
                return (
                  <div
                    key={repo.id}
                    className="flex items-center justify-between rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                  >
                    <Link
                      href={`/repositories/${repo.id}`}
                      className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                    >
                      <Icon name="github" size={16} />
                      <span>{repo.name}</span>
                    </Link>
                    {canManageTeamsAndUsers ? (
                      <button
                        type="button"
                        onClick={() => toggleTeamRepo(team.id, repo.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all ${
                          assigned
                            ? "border-[#22d3ee]/60 bg-[#06b6d4]/20 text-[var(--text-primary)]"
                            : "border-[var(--border-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {assigned ? "Assigned" : "Assign"}
                      </button>
                    ) : (
                      assigned && <Badge style="solid">ASSIGNED</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center gap-3">
              <IconTile icon="shield" size="sm" tone="pink" />
              <h2 className="font-display text-[17px] font-bold text-[var(--text-primary)]">
                Manager Capabilities
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[var(--text-secondary)]">
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-[#22d3ee]" />
                <span>All Developer powers (analyze PRs, review &amp; run tests)</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-[#22d3ee]" />
                <span>Create teams &amp; assign repositories</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-[#22d3ee]" />
                <span>Add new users &amp; assign across multiple teams</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" size={14} className="text-[#22d3ee]" />
                <span>Set 1 role per user per team (Manager / Developer / Viewer)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
