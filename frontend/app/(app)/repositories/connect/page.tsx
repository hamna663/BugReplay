"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  FilterSelect,
  IconTile,
  ToggleSwitch,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

interface GitHubAvailableRepo {
  name: string;
  owner: string;
  visibility: "PRIVATE" | "PUBLIC";
  language: "JAVASCRIPT" | "PYTHON" | "MARKDOWN";
  defaultBranch: string;
  openPrs: number;
  updated: string;
  alreadyConnected?: boolean;
}

const AVAILABLE_REPOS: GitHubAvailableRepo[] = [
  {
    name: "frontend-app",
    owner: "alexmorgan",
    visibility: "PRIVATE",
    language: "JAVASCRIPT",
    defaultBranch: "main",
    openPrs: 4,
    updated: "2 days ago",
  },
  {
    name: "backend-api",
    owner: "alexmorgan",
    visibility: "PRIVATE",
    language: "PYTHON",
    defaultBranch: "main",
    openPrs: 3,
    updated: "Yesterday",
  },
  {
    name: "payments-service",
    owner: "acme-labs",
    visibility: "PRIVATE",
    language: "PYTHON",
    defaultBranch: "main",
    openPrs: 2,
    updated: "5 days ago",
    alreadyConnected: true,
  },
  {
    name: "auth-service",
    owner: "alexmorgan",
    visibility: "PRIVATE",
    language: "PYTHON",
    defaultBranch: "main",
    openPrs: 5,
    updated: "3 hours ago",
  },
  {
    name: "mobile-client",
    owner: "acme-labs",
    visibility: "PUBLIC",
    language: "JAVASCRIPT",
    defaultBranch: "main",
    openPrs: 1,
    updated: "1 week ago",
  },
  {
    name: "docs-site",
    owner: "acme-labs",
    visibility: "PUBLIC",
    language: "MARKDOWN",
    defaultBranch: "main",
    openPrs: 0,
    updated: "2 weeks ago",
  },
];

export default function ConnectRepositoryPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(2);
  const [authorized, setAuthorized] = useState(true);
  const [authorizing, setAuthorizing] = useState(false);
  const [selected, setSelected] = useState<GitHubAvailableRepo>(AVAILABLE_REPOS[0]);
  const [search, setSearch] = useState("");
  const [lang, setLang] = useState("ALL");
  const [vis, setVis] = useState("ALL");
  const [ownerFilter, setOwnerFilter] = useState("ALL");
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [connectedSuccess, setConnectedSuccess] = useState(false);

  const filtered = AVAILABLE_REPOS.filter((r) => {
    const m1 =
      !search.trim() ||
      `${r.name} ${r.owner}`.toLowerCase().includes(search.toLowerCase());
    const m2 = lang === "ALL" || r.language === lang;
    const m3 = vis === "ALL" || r.visibility === vis;
    const m4 = ownerFilter === "ALL" || r.owner === ownerFilter;
    return m1 && m2 && m3 && m4;
  });

  const handleAuthorize = () => {
    setAuthorizing(true);
    setTimeout(() => {
      setAuthorized(true);
      setAuthorizing(false);
      setStep(2);
    }, 650);
  };

  const handleConfirm = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnectedSuccess(true);
    }, 650);
  };

  return (
    <AppShell breadcrumb="Repositories / Connect">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Connect Repository
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Authorize GitHub, choose a repository and confirm the connection
          </p>
        </div>
        <ButtonLink href="/repositories" variant="ghost" size="sm">
          Back to Repositories
        </ButtonLink>
      </div>

      {/* Interactive 3-Step Stepper */}
      <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
        {[
          { num: 1 as const, label: "Connect GitHub" },
          { num: 2 as const, label: "Select Repository" },
          { num: 3 as const, label: "Confirm Connection" },
        ].map((item, idx) => {
          const isCompleted = step > item.num || connectedSuccess;
          const isCurrent = step === item.num && !connectedSuccess;
          const clickable = item.num === 1 || authorized;

          return (
            <React.Fragment key={item.num}>
              <button
                type="button"
                disabled={!clickable}
                onClick={() => {
                  setConnectedSuccess(false);
                  setStep(item.num);
                }}
                className={`flex items-center gap-2.5 transition-opacity ${
                  clickable ? "cursor-pointer" : "cursor-not-allowed opacity-50"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-brand text-[14px] font-bold ${
                    isCompleted || isCurrent
                      ? "icon-tile-gradient"
                      : "border border-[var(--border-card)] bg-[var(--surface-input)] text-[var(--text-primary)]"
                  }`}
                >
                  {isCompleted ? <Icon name="check" size={16} /> : item.num}
                </span>
                <span
                  className={`text-[14px] font-medium ${
                    isCurrent || isCompleted
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  {item.label}
                </span>
              </button>
              {idx < 2 && (
                <span
                  className={`h-[2px] w-10 sm:w-14 ${
                    step > item.num ? "bg-[#0f9488]" : "bg-[var(--border-card)]"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Connected / Authorization Status Card (Step 1) */}
      <div className="glass-panel mt-7 flex flex-wrap items-center justify-between gap-4 rounded-[20px] p-5">
        <div className="flex items-center gap-4">
          <IconTile icon="github" size="md" />
          <div>
            <div className="font-display text-[16px] font-bold text-[var(--text-primary)]">
              {authorized
                ? "GitHub account connected"
                : "GitHub authorization required"}
            </div>
            <div className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
              {authorized
                ? "Authorized as @alexmorgan · read access to selected repositories"
                : "Authorize BugReplay via GitHub OAuth to list and sync repositories"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge style={authorized ? "solid" : "outline"}>
            {authorized ? "CONNECTED" : "DISCONNECTED"}
          </Badge>
          {authorized ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setAuthorized(false);
                setConnectedSuccess(false);
                setStep(1);
              }}
            >
              Disconnect
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleAuthorize}
              disabled={authorizing}
            >
              {authorizing ? "Authorizing…" : "Authorize GitHub"}
            </Button>
          )}
        </div>
      </div>

      {/* Step 1 Details when active or disconnected */}
      {step === 1 && (
        <div className="glass-panel mt-6 rounded-[20px] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              GitHub OAuth Permissions
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              STEP 1
            </span>
          </div>
          <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
            BugReplay requests minimum read-only access so it can inspect diffs,
            tests, and pull request metadata without modifying your branches.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                scope: "repo:read",
                desc: "Fetch source files and existing test suites",
              },
              {
                scope: "pull_requests:read",
                desc: "Read open PRs, commits, and changed functions",
              },
              {
                scope: "metadata:read",
                desc: "List repositories and branch protection rules",
              },
            ].map((item) => (
              <div
                key={item.scope}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
              >
                <div className="font-mono text-[12px] font-medium text-[#22d3ee]">
                  {item.scope}
                </div>
                <div className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {authorized ? (
              <Button
                variant="primary"
                size="md"
                iconRight="arrow"
                onClick={() => setStep(2)}
              >
                Continue to Select Repository
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                iconLeft="github"
                onClick={handleAuthorize}
                disabled={authorizing}
              >
                {authorizing ? "Connecting to GitHub…" : "Authorize with GitHub"}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Step 2: Select Repository */}
      {authorized && step >= 2 && !connectedSuccess && (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[300px]">
                <Icon
                  name="scan"
                  size={15}
                  className="mr-2.5 shrink-0 text-[var(--text-muted)]"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search available repositories…"
                  className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
              </div>
              <FilterSelect
                label="Owner"
                value={ownerFilter}
                options={["alexmorgan", "acme-labs"]}
                onChange={setOwnerFilter}
              />
              <FilterSelect
                label="Language"
                value={lang}
                options={["JAVASCRIPT", "PYTHON", "MARKDOWN"]}
                onChange={setLang}
              />
              <FilterSelect
                label="Visibility"
                value={vis}
                options={["PRIVATE", "PUBLIC"]}
                onChange={setVis}
              />
            </div>

            {step === 2 && (
              <Button
                variant="primary"
                size="sm"
                iconRight="arrow"
                onClick={() => setStep(3)}
              >
                Continue with {selected.name}
              </Button>
            )}
          </div>

          <div className="glass-panel mt-5 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[740px] text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  <th className="w-12 px-5 py-3" />
                  <th className="px-5 py-3">REPOSITORY</th>
                  <th className="px-5 py-3">OWNER</th>
                  <th className="px-5 py-3">VISIBILITY</th>
                  <th className="px-5 py-3">LANGUAGE</th>
                  <th className="px-5 py-3">OPEN PRS</th>
                  <th className="px-5 py-3">LAST UPDATED</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
                {filtered.map((repo) => {
                  const isSelected = selected.name === repo.name;
                  return (
                    <tr
                      key={repo.name}
                      onClick={() => {
                        setSelected(repo);
                        setStep(3);
                      }}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#0891b2]/15"
                          : "hover:bg-[var(--surface-subtle)]"
                      }`}
                    >
                      <td className="px-5 py-3.5">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                            isSelected
                              ? "border-[#22d3ee] bg-[#0f9488] text-white"
                              : "border-[var(--border-input)]"
                          }`}
                        >
                          {isSelected && <Icon name="check" size={12} />}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                        <div className="flex items-center gap-2.5">
                          <span>{repo.name}</span>
                          {repo.alreadyConnected && (
                            <Badge style="outline">REAUTHORIZE</Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                        {repo.owner}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge style="muted">{repo.visibility}</Badge>
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge
                          style={repo.language === "MARKDOWN" ? "outline" : "blue"}
                        >
                          {repo.language}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[13px] text-[var(--text-secondary)]">
                        {repo.openPrs}
                      </td>
                      <td className="px-5 py-3.5 text-[var(--text-secondary)]">
                        {repo.updated}
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-8 text-center text-[14px] text-[var(--text-secondary)]"
                    >
                      No repositories match your current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Step 3: Confirm Connection Card */}
      {authorized && step === 3 && !connectedSuccess && (
        <div className="glass-panel mt-6 rounded-[20px] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Confirm Connection
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              STEP 3
            </span>
          </div>

          <div className="mt-5 space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Selected repository
              </span>
              <span className="font-medium text-[var(--text-primary)]">
                {selected.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Owner</span>
              <span className="font-medium text-[var(--text-primary)]">
                {selected.owner}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Default branch</span>
              <span className="font-mono text-[var(--text-primary)]">
                {selected.defaultBranch}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Language</span>
              <Badge style={selected.language === "MARKDOWN" ? "outline" : "blue"}>
                {selected.language}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Permissions required
              </span>
              <span className="text-[var(--text-primary)]">
                Read repository contents and pull requests
              </span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[var(--text-secondary)]">
                Auto-analyze new pull requests
              </span>
              <ToggleSwitch
                checked={autoAnalyze}
                onChange={setAutoAnalyze}
                ariaLabel="Auto-analyze new pull requests"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={handleConfirm}
              disabled={connecting}
            >
              {connecting ? "Connecting Repository…" : "Confirm Connection"}
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => setStep(2)}
            >
              Back
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => router.push("/repositories")}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Success State after confirming */}
      {connectedSuccess && (
        <div className="glass-elevated mt-6 flex flex-col items-center rounded-[20px] p-10 text-center">
          <IconTile icon="check" size="lg" />
          <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#22d3ee]">
            SUCCESS STATE
          </div>
          <h2 className="mt-2 font-display text-[24px] font-bold text-[var(--text-primary)]">
            {selected.name} connected successfully.
          </h2>
          <p className="mt-2 max-w-[460px] text-[14px] text-[var(--text-secondary)]">
            {autoAnalyze
              ? "Webhook configured for automatic pull request analysis on every update."
              : "Repository synced. Open the repository to pick a pull request to analyze."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink
              href={`/repositories/${selected.name}`}
              variant="primary"
              size="md"
              iconRight="arrow"
            >
              Open Repository
            </ButtonLink>
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                setConnectedSuccess(false);
                setStep(2);
              }}
            >
              Connect Another
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
