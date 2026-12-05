"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  ButtonLink,
  FilterSelect,
  IconTile,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { REPOSITORIES, statusBadgeStyle } from "@/lib/mock-data";

export default function RepositoriesPage() {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [updatedFilter, setUpdatedFilter] = useState("ALL");

  const filtered = REPOSITORIES.filter((r) => {
    const matchesSearch =
      !search.trim() ||
      `${r.name} ${r.owner} ${r.description}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesLang = language === "ALL" || r.language === language;
    const matchesStatus = status === "ALL" || r.status === status;
    return matchesSearch && matchesLang && matchesStatus;
  });

  return (
    <AppShell breadcrumb="Repositories">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            My Repositories
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Manage your connected GitHub repositories
          </p>
        </div>
        <ButtonLink
          href="/repositories/connect"
          variant="primary"
          size="sm"
          iconRight="plus"
        >
          Connect Repository
        </ButtonLink>
      </div>

      {/* Filters */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon
            name="scan"
            size={15}
            className="mr-2.5 shrink-0 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search repositories…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Language"
          value={language}
          options={["JAVASCRIPT", "PYTHON"]}
          onChange={setLanguage}
        />
        <FilterSelect
          label="Connection status"
          value={status}
          options={["CONNECTED", "REAUTHORIZE"]}
          onChange={setStatus}
        />
        <FilterSelect
          label="Last updated"
          value={updatedFilter}
          options={["Today", "This week", "This month"]}
          onChange={setUpdatedFilter}
        />
      </div>

      {/* Repository Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((repo) => (
          <div
            key={repo.id}
            className="glass-panel flex flex-col justify-between rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <IconTile icon="folder" size="md" />
                  <div>
                    <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                      {repo.name}
                    </h2>
                    <div className="font-mono text-[12px] text-[var(--text-secondary)]">
                      {repo.owner}
                    </div>
                  </div>
                </div>
                <Badge style={statusBadgeStyle(repo.status)}>
                  {repo.status}
                </Badge>
              </div>

              <p className="mt-4 text-[14px] text-[var(--text-secondary)]">
                {repo.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge style="blue">{repo.language}</Badge>
                <Badge style="muted">{repo.visibility}</Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  { label: "OPEN PRS", value: repo.openPrs },
                  { label: "ANALYSES", value: repo.analyses },
                  { label: "BUGS", value: repo.bugs },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[10px] bg-[var(--surface-input)] p-2.5"
                  >
                    <div className="font-display text-[20px] font-bold text-[var(--text-primary)]">
                      {m.value}
                    </div>
                    <div className="font-mono text-[9px] text-[var(--text-secondary)]">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <ButtonLink
                href={`/repositories/${repo.id}`}
                variant="ghost"
                size="sm"
              >
                Open Repository
              </ButtonLink>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {repo.updatedAgo}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
