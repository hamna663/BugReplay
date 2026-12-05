"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  ButtonLink,
  IconTile,
  StatCard,
} from "@/components/ui/Primitives";
import { PULL_REQUESTS, statusBadgeStyle } from "@/lib/mock-data";

export default function PullRequestDetailsPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";
  const pr = PULL_REQUESTS.find((p) => p.id === prId) ?? PULL_REQUESTS[0];
  const [activeTab, setActiveTab] = useState<"overview" | "files">("overview");

  const changedFiles = [
    "auth/session.js",
    "auth/token.js",
    "components/LoginForm.jsx",
    "api/client.js",
  ];

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / Pull Requests / ${pr.number}`}>
      {/* Header Card */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-[20px] p-6 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[26px] font-bold text-[var(--text-primary)]">
              {pr.number} {pr.title}
            </h1>
            <Badge style={statusBadgeStyle(pr.status)}>{pr.status}</Badge>
          </div>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            {pr.author} · {pr.branch} · Created {pr.createdDate} · Updated{" "}
            {pr.updatedDate}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink
            href={`/repositories/${repoId}/pull-requests/${prId}/analysis/diff`}
            variant="ghost"
            size="sm"
          >
            Open on GitHub
          </ButtonLink>
          <ButtonLink
            href={`/repositories/${repoId}/pull-requests/${prId}/analysis`}
            variant="primary"
            size="sm"
            iconRight="arrow"
          >
            Start Analysis
          </ButtonLink>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="doc" value={pr.filesCount} label="FILES CHANGED" />
        <StatCard
          icon="code"
          value={pr.functionsModified}
          label="FUNCTIONS MODIFIED"
        />
        <StatCard icon="plus" value={`+${pr.linesAdded}`} label="LINES ADDED" />
        <StatCard
          icon="x"
          value={`−${pr.linesRemoved}`}
          label="LINES REMOVED"
        />
      </div>

      {/* Tabs */}
      <div className="mt-6 flex items-center gap-7 overflow-x-auto border-b border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`relative pb-3 text-[14px] font-medium ${
            activeTab === "overview"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)]"
          }`}
        >
          Overview
          {activeTab === "overview" && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
          )}
        </button>
        <Link
          href={`/repositories/${repoId}/pull-requests/${prId}/analysis/diff`}
          className="pb-3 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          Changes
        </Link>
        <button
          type="button"
          onClick={() => setActiveTab("files")}
          className={`relative pb-3 text-[14px] font-medium ${
            activeTab === "files"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)]"
          }`}
        >
          Files
          {activeTab === "files" && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
          )}
        </button>
        <Link
          href={`/repositories/${repoId}/pull-requests/${prId}/analysis`}
          className="pb-3 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          Analysis Results
        </Link>
      </div>

      {/* Content */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-8">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Description
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {pr.description}
          </p>

          <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            CHANGED FILES
          </div>
          <div className="mt-3 space-y-2.5">
            {changedFiles.map((file) => (
              <Link
                key={file}
                href={`/repositories/${repoId}/pull-requests/${prId}/analysis/diff`}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 transition-colors hover:border-[#22d3ee]"
              >
                <div className="flex items-center gap-3.5">
                  <IconTile icon="doc" size="sm" />
                  <div>
                    <div className="text-[14px] font-medium text-[var(--text-primary)]">
                      {file}
                    </div>
                    <div className="text-[12px] text-[var(--text-secondary)]">
                      Modified
                    </div>
                  </div>
                </div>
                <Badge style="muted">+24 −6</Badge>
              </Link>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[20px] p-6 lg:col-span-4 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Analysis Status
          </h2>
          <div className="mt-5 space-y-4 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Latest analysis
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {pr.latestAnalysisId}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Status</span>
              <Badge style="solid">COMPLETED</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Test gaps</span>
              <span className="font-medium text-[var(--text-primary)]">
                {pr.testGapsCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Bugs detected
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {pr.bugsCount}
              </span>
            </div>
          </div>
          <div className="mt-6">
            <ButtonLink
              href={`/repositories/${repoId}/pull-requests/${prId}/analysis`}
              variant="ghost"
              size="sm"
              className="w-full"
            >
              View Analysis Results
            </ButtonLink>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
