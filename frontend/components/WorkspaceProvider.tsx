"use client";

import React, { createContext, useContext, useState } from "react";
import {
  ADMIN_USERS,
  TEAMS,
  type AdminUser,
  type Team,
  type TeamMember,
  type UserRole,
} from "@/lib/mock-data";
import type { AccentTone } from "@/components/ui/Primitives";

export interface TeamAssignment {
  teamId: string;
  role: UserRole;
}

export interface AddUserInput {
  name: string;
  email: string;
  username?: string;
  role: UserRole;
  teamAssignments: TeamAssignment[];
}

export interface CreateTeamInput {
  name: string;
  description: string;
  tone: AccentTone;
  leadId: string;
  members: TeamMember[];
  repoIds: string[];
}

export interface UserTeamMembership {
  team: Team;
  role: UserRole;
}

interface WorkspaceContextValue {
  users: AdminUser[];
  teams: Team[];
  actingRole: UserRole;
  setActingRole: (role: UserRole) => void;
  canActAsDeveloper: boolean;
  canManageTeamsAndUsers: boolean;
  canManageRoles: boolean;
  addUser: (input: AddUserInput) => AdminUser;
  updateUserRole: (userId: string, role: UserRole) => void;
  updateUserStatus: (userId: string, status: AdminUser["status"]) => void;
  createTeam: (input: CreateTeamInput) => Team;
  updateTeam: (
    teamId: string,
    patch: Partial<Pick<Team, "name" | "description" | "tone" | "leadId">>
  ) => void;
  addMemberToTeam: (teamId: string, userId: string, role?: UserRole) => void;
  updateTeamMemberRole: (teamId: string, userId: string, role: UserRole) => void;
  removeMemberFromTeam: (teamId: string, userId: string) => void;
  toggleUserTeam: (userId: string, teamId: string, role?: UserRole) => void;
  toggleTeamRepo: (teamId: string, repoId: string) => void;
  getUserTeams: (userId: string) => Team[];
  getUserMemberships: (userId: string) => UserTeamMembership[];
  getUserRoleInTeam: (teamId: string, userId: string) => UserRole | null;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Ensures a user appears at most once per team (1 role per user in a team). */
function dedupeMembers(members: TeamMember[]): TeamMember[] {
  const seen = new Map<string, TeamMember>();
  for (const m of members) {
    seen.set(m.userId, m);
  }
  return Array.from(seen.values());
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<AdminUser[]>(ADMIN_USERS);
  const [teams, setTeams] = useState<Team[]>(TEAMS);
  const [actingRole, setActingRole] = useState<UserRole>("MANAGER");

  const canActAsDeveloper =
    actingRole === "ADMINISTRATOR" ||
    actingRole === "MANAGER" ||
    actingRole === "DEVELOPER";
  const canManageTeamsAndUsers =
    actingRole === "ADMINISTRATOR" || actingRole === "MANAGER";
  const canManageRoles =
    actingRole === "ADMINISTRATOR" || actingRole === "MANAGER";

  const addUser = (input: AddUserInput): AdminUser => {
    const baseSlug = slugify(input.name) || "member";
    const uniqueId = users.some((u) => u.id === baseSlug)
      ? `${baseSlug}-${users.length + 1}`
      : baseSlug;
    const rawHandle = (input.username || baseSlug).replace(/^@/, "");
    const newUser: AdminUser = {
      id: uniqueId,
      name: input.name.trim(),
      username: `@${rawHandle}`,
      email: input.email.trim(),
      role: input.role,
      status: "ACTIVE",
      registered: "Just now",
      registeredFull: "5 Dec 2026",
    };

    setUsers((prev) => [newUser, ...prev]);

    if (input.teamAssignments.length > 0) {
      const assignmentMap = new Map(
        input.teamAssignments.map((a) => [a.teamId, a.role])
      );
      setTeams((prev) =>
        prev.map((team) => {
          const assignedRole = assignmentMap.get(team.id);
          if (!assignedRole) return team;
          return {
            ...team,
            members: dedupeMembers([
              ...team.members,
              { userId: uniqueId, role: assignedRole },
            ]),
          };
        })
      );
    }

    return newUser;
  };

  const updateUserRole = (userId: string, role: UserRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
  };

  const updateUserStatus = (userId: string, status: AdminUser["status"]) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status } : u))
    );
  };

  const createTeam = (input: CreateTeamInput): Team => {
    const baseId = slugify(input.name) || "team";
    const id = teams.some((t) => t.id === baseId)
      ? `${baseId}-${teams.length + 1}`
      : baseId;

    const initialMembers = [...input.members];
    if (
      input.leadId &&
      !initialMembers.some((m) => m.userId === input.leadId)
    ) {
      initialMembers.unshift({ userId: input.leadId, role: "MANAGER" });
    }

    const created: Team = {
      id,
      name: input.name.trim(),
      description: input.description.trim(),
      tone: input.tone,
      leadId: input.leadId,
      members: dedupeMembers(initialMembers),
      repoIds: input.repoIds,
      createdAt: "5 Dec 2026",
    };
    setTeams((prev) => [created, ...prev]);
    return created;
  };

  const updateTeam = (
    teamId: string,
    patch: Partial<Pick<Team, "name" | "description" | "tone" | "leadId">>
  ) => {
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        const nextLead = patch.leadId ?? t.leadId;
        const nextMembers =
          nextLead && !t.members.some((m) => m.userId === nextLead)
            ? [...t.members, { userId: nextLead, role: "MANAGER" as UserRole }]
            : t.members;
        return { ...t, ...patch, members: nextMembers };
      })
    );
  };

  const addMemberToTeam = (
    teamId: string,
    userId: string,
    role?: UserRole
  ) => {
    const fallbackRole =
      role ?? users.find((u) => u.id === userId)?.role ?? "DEVELOPER";
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        const existing = t.members.find((m) => m.userId === userId);
        if (existing) {
          // Enforce 1 role per user in a team by updating existing entry
          return {
            ...t,
            members: t.members.map((m) =>
              m.userId === userId ? { ...m, role: fallbackRole } : m
            ),
          };
        }
        return {
          ...t,
          members: [...t.members, { userId, role: fallbackRole }],
        };
      })
    );
  };

  const updateTeamMemberRole = (
    teamId: string,
    userId: string,
    role: UserRole
  ) => {
    setTeams((prev) =>
      prev.map((t) =>
        t.id === teamId
          ? {
              ...t,
              members: t.members.map((m) =>
                m.userId === userId ? { ...m, role } : m
              ),
            }
          : t
      )
    );
  };

  const removeMemberFromTeam = (teamId: string, userId: string) => {
    setTeams((prev) =>
      prev.map((t) =>
        t.id === teamId
          ? { ...t, members: t.members.filter((m) => m.userId !== userId) }
          : t
      )
    );
  };

  const toggleUserTeam = (
    userId: string,
    teamId: string,
    role?: UserRole
  ) => {
    const fallbackRole =
      role ?? users.find((u) => u.id === userId)?.role ?? "DEVELOPER";
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        const exists = t.members.some((m) => m.userId === userId);
        return {
          ...t,
          members: exists
            ? t.members.filter((m) => m.userId !== userId)
            : [...t.members, { userId, role: fallbackRole }],
        };
      })
    );
  };

  const toggleTeamRepo = (teamId: string, repoId: string) => {
    setTeams((prev) =>
      prev.map((t) => {
        if (t.id !== teamId) return t;
        const exists = t.repoIds.includes(repoId);
        return {
          ...t,
          repoIds: exists
            ? t.repoIds.filter((id) => id !== repoId)
            : [...t.repoIds, repoId],
        };
      })
    );
  };

  const getUserTeams = (userId: string) =>
    teams.filter((t) => t.members.some((m) => m.userId === userId));

  const getUserMemberships = (userId: string): UserTeamMembership[] =>
    teams
      .map((team) => {
        const entry = team.members.find((m) => m.userId === userId);
        return entry ? { team, role: entry.role } : null;
      })
      .filter((item): item is UserTeamMembership => item !== null);

  const getUserRoleInTeam = (teamId: string, userId: string): UserRole | null => {
    const team = teams.find((t) => t.id === teamId);
    if (!team) return null;
    return team.members.find((m) => m.userId === userId)?.role ?? null;
  };

  return (
    <WorkspaceContext.Provider
      value={{
        users,
        teams,
        actingRole,
        setActingRole,
        canActAsDeveloper,
        canManageTeamsAndUsers,
        canManageRoles,
        addUser,
        updateUserRole,
        updateUserStatus,
        createTeam,
        updateTeam,
        addMemberToTeam,
        updateTeamMemberRole,
        removeMemberFromTeam,
        toggleUserTeam,
        toggleTeamRepo,
        getUserTeams,
        getUserMemberships,
        getUserRoleInTeam,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return ctx;
}
