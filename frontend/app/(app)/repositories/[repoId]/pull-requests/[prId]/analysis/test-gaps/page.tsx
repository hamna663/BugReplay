"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  FilterSelect,
  IconTile,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";
import { TEST_GAPS, statusBadgeStyle } from "@/lib/mock-data";

export default function TestGapAnalysisPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";

  const [search, setSearch] = useState("");
  const [confidence, setConfidence] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const filtered = TEST_GAPS.filter((g) => {
    const mSearch =
      !search.trim() ||
      `${g.id} ${g.description} ${g.file}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const mConf = confidence === "ALL" || g.confidence === confidence;
    const mStatus = status === "ALL" || g.status === status;
    return mSearch && mConf && mStatus;
  });

  const activeGap = filtered[selectedIdx] ?? filtered[0] ?? TEST_GAPS[0];

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Test Gaps`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Test Gap Analysis
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            5 test gaps identified
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedIdx((i) => Math.max(0, i - 1))}
            disabled={selectedIdx === 0}
          >
            Previous Gap
          </Button>
          <Button
            variant="primary"
            size="sm"
            iconRight="arrow"
            onClick={() =>
              setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1))
            }
            disabled={selectedIdx >= filtered.length - 1}
          >
            Next Gap
          </Button>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="test-gaps" />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex h-10 w-full items-center rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] px-3.5 sm:w-[320px]">
          <Icon name="scan" size={15} className="mr-2.5 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIdx(0);
            }}
            placeholder="Search gaps…"
            className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>
        <FilterSelect
          label="Confidence"
          value={confidence}
          options={["HIGH", "MEDIUM", "LOW"]}
          onChange={(v) => {
            setConfidence(v);
            setSelectedIdx(0);
          }}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={["PENDING REVIEW", "TEST GENERATED", "ACCEPTED", "REJECTED"]}
          onChange={(v) => {
            setStatus(v);
            setSelectedIdx(0);
          }}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Gap List */}
        <div className="glass-panel rounded-[20px] p-5 lg:col-span-5">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Test Gaps
          </h2>
          <div className="mt-4 space-y-3">
            {filtered.map((g, idx) => {
              const active = g.id === activeGap.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-[#22d3ee] bg-[#0891b2]/15"
                      : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">
                      {g.id}
                    </span>
                    <Badge style={statusBadgeStyle(g.confidence)}>
                      {g.confidence}
                    </Badge>
                  </div>
                  <div className="mt-2 text-[14px] font-medium text-[var(--text-primary)]">
                    {g.description}
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[var(--text-secondary)]">
                    {g.file}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Gap Detail */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-7 lg:self-start">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[20px] font-bold text-[var(--text-primary)]">
              {activeGap.description}
            </h2>
            <span className="font-mono text-[12px] text-[var(--text-secondary)]">
              {activeGap.id}
            </span>
          </div>

          <div className="mt-5 space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Affected file</span>
              <span className="font-mono text-[var(--text-primary)]">
                {activeGap.file}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Affected function
              </span>
              <span className="font-mono text-[var(--text-primary)]">
                {activeGap.fn}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Confidence</span>
              <Badge style={statusBadgeStyle(activeGap.confidence)}>
                {activeGap.confidence}
              </Badge>
            </div>
          </div>

          <p className="mt-5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {activeGap.explanation}
          </p>

          <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            SUGGESTED TEST SCENARIOS
          </div>
          <div className="mt-3 space-y-2.5">
            {activeGap.suggestedScenarios.map((sc) => (
              <div
                key={sc}
                className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5"
              >
                <IconTile icon="flask" size="sm" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    {sc}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    Suggested scenario
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <ButtonLink
              href={`/repositories/${repoId}/pull-requests/${prId}/analysis/tests`}
              variant="primary"
              size="sm"
              iconRight="arrow"
            >
              View Generated Tests
            </ButtonLink>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
