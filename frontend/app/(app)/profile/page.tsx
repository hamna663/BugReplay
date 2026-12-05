"use client";

import React, { useState } from "react";
import Link from "next/link";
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
import { statusBadgeStyle } from "@/lib/mock-data";

export default function ProfilePage() {
  const { actingRole, getUserTeams } = useWorkspace();
  const myTeams = getUserTeams("alex-morgan");
  const [fullName, setFullName] = useState("Alex Morgan");
  const [username, setUsername] = useState("alexmorgan");
  const [email, setEmail] = useState("alex@example.com");
  const [editing, setEditing] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = () => {
    setEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <AppShell breadcrumb="Profile">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Profile
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Manage your personal and account information
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/reset-password" variant="ghost" size="sm">
            Change Password
          </ButtonLink>
          <Button
            variant="primary"
            size="sm"
            onClick={() => (editing ? handleSave() : setEditing(true))}
          >
            {editing ? "Save Profile" : "Edit Profile"}
          </Button>
        </div>
      </div>

      {savedToast && (
        <div className="mt-5 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
          Profile changes saved.
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Avatar Card */}
        <div className="glass-panel flex flex-col items-center rounded-[20px] p-7 text-center lg:col-span-4 lg:self-start">
          <div className="icon-tile-gradient flex h-28 w-28 items-center justify-center rounded-full">
            <Icon name="user" size={50} />
          </div>
          <h2 className="mt-4 font-display text-[24px] font-bold text-[var(--text-primary)]">
            {fullName}
          </h2>
          <p className="mt-1 font-mono text-[14px] text-[var(--text-secondary)]">
            @{username}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge style={statusBadgeStyle(actingRole)}>{actingRole}</Badge>
            <Badge style="blue">EMAIL VERIFIED</Badge>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-8">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Personal Information
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <InputField
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                readOnly={!editing}
              />
              <InputField
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                readOnly={!editing}
              />
              <InputField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={!editing}
              />
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Account Information
            </h2>
            <div className="mt-5 space-y-4 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">User Role</span>
                <Badge style={statusBadgeStyle(actingRole)}>{actingRole}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Account Created
                </span>
                <span className="text-[var(--text-primary)]">
                  12 November 2026
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Account Status
                </span>
                <Badge style="solid">ACTIVE</Badge>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                Teams Membership
              </h2>
              <Link
                href="/teams"
                className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee] hover:underline"
              >
                VIEW ALL TEAMS
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {myTeams.map((team) => (
                <Link
                  key={team.id}
                  href={`/teams/${team.id}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--surface-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:border-[#22d3ee]"
                >
                  <Icon name="users" size={14} className="text-[#22d3ee]" />
                  <span>{team.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              GitHub Connection
            </h2>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
              <div className="flex items-center gap-3.5">
                <IconTile icon="github" size="sm" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    Connected as @{username}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    Repository access granted
                  </div>
                </div>
              </div>
              <Badge style="solid">CONNECTED</Badge>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
