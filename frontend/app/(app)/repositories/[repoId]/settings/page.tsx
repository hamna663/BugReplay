"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  IconTile,
  InputField,
} from "@/components/ui/Primitives";
import { DisconnectRepoModal } from "@/components/ui/ModalsAndStates";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";

export default function RepositorySettingsPage() {
  const params = useParams<{ repoId: string }>();
  const router = useRouter();
  const repo = useRepo(params?.repoId || "frontend-app");
  const [saved, setSaved] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name} / Settings`}>
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Repository Settings
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          {repo.name} · Configuration and integration
        </p>
      </div>

      <RepoTabs repoId={repo.id} active="settings" />

      <div className="mt-7 space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* General */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
            className="glass-panel rounded-[20px] p-6 lg:col-span-7"
          >
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              General
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField label="Repository name" defaultValue={repo.name} />
              <InputField
                label="Owner"
                defaultValue={repo.owner.replace("@", "")}
              />
            </div>
            <div className="mt-4">
              <InputField
                label="GitHub URL"
                defaultValue={`github.com/${repo.owner.replace("@", "")}/${repo.name}`}
              />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <Button type="submit" variant="primary" size="sm">
                Save Changes
              </Button>
              {saved && (
                <span className="text-[13px] text-[#22d3ee]">Saved!</span>
              )}
            </div>
          </form>

          {/* Integration */}
          <div className="glass-panel rounded-[20px] p-6 lg:col-span-5">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Integration
            </h2>
            <div className="mt-5 space-y-4 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  GitHub connection
                </span>
                <Badge style="solid">CONNECTED</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Last synchronization
                </span>
                <span className="text-[var(--text-primary)]">
                  {repo.lastSync}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Repository permissions
                </span>
                <span className="text-[var(--text-primary)]">
                  Read contents and pull requests
                </span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="ghost" size="sm">
                Refresh Repository
              </Button>
              <Button variant="ghost" size="sm">
                Reconnect GitHub
              </Button>
            </div>
          </div>
        </div>

        {/* Repository Management */}
        <div className="glass-panel rounded-[20px] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Repository Management
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              DESTRUCTIVE ACTIONS REQUIRE CONFIRMATION
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {[
              {
                icon: "x" as const,
                title: "Disconnect Repository",
                desc: "Stored access credentials will be deleted",
                action: "Disconnect",
              },
              {
                icon: "lock" as const,
                title: "Delete stored credentials",
                desc: "Remove access tokens saved for this repository",
                action: "Delete",
              },
              {
                icon: "folder" as const,
                title: "Remove from BugReplay",
                desc: "Analysis history is kept for 30 days",
                action: "Remove",
              },
            ].map((row) => (
              <div
                key={row.title}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
              >
                <div className="flex items-center gap-3.5">
                  <IconTile icon={row.icon} size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {row.title}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                      {row.desc}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setDisconnectOpen(true)}
                >
                  {row.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DisconnectRepoModal
        open={disconnectOpen}
        repoName={repo.name.toUpperCase()}
        onClose={() => setDisconnectOpen(false)}
        onConfirm={() => router.push("/repositories")}
      />
    </AppShell>
  );
}
