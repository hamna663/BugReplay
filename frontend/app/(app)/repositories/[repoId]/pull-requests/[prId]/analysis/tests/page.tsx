"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  IconTile,
  ProgressBar,
} from "@/components/ui/Primitives";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";
import { GENERATED_TESTS, statusBadgeStyle } from "@/lib/mock-data";

export default function GeneratedTestsPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";

  const [tests, setTests] = useState(GENERATED_TESTS);
  const [filterTab, setFilterTab] = useState("All");

  const reviewedCount = tests.filter((t) => t.status !== "PENDING REVIEW").length;

  const updateStatus = (
    id: string,
    next: "ACCEPTED" | "REJECTED" | "PENDING REVIEW"
  ) => {
    setTests((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: next } : t))
    );
  };

  const visible = tests.filter((t) => {
    if (filterTab === "All") return true;
    return t.status === filterTab.toUpperCase();
  });

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Generated Tests`}>
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Generated Test Cases
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          12 tests generated · {reviewedCount + 3} reviewed
        </p>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="tests" />

      {/* Review progress bar + Filter tabs */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-6 border-b border-[var(--border-subtle)] sm:border-none">
          {["All", "Pending Review", "Accepted", "Rejected"].map((tab) => {
            const active = filterTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterTab(tab)}
                className={`relative pb-2 text-[14px] font-medium ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[13px] text-[var(--text-secondary)]">
            Review progress
          </span>
          <div className="w-36">
            <ProgressBar value={reviewedCount + 3} max={12} />
          </div>
          <span className="font-mono text-[13px] text-[var(--text-primary)]">
            {reviewedCount + 3} of 12
          </span>
        </div>
      </div>

      {/* Test Case Cards */}
      <div className="mt-6 space-y-4">
        {visible.map((tc, idx) => (
          <div key={tc.id} className="glass-panel rounded-[20px] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <IconTile icon="flask" size="md" />
                <div>
                  <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                    {tc.title}
                  </h2>
                  <p className="mt-0.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    {tc.gapId} · {tc.fn} · {tc.file}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge style={statusBadgeStyle(tc.status)}>{tc.status}</Badge>
                <ButtonLink
                  href={`/repositories/${repoId}/pull-requests/${prId}/analysis/review`}
                  variant="ghost"
                  size="sm"
                >
                  Review Test
                </ButtonLink>
              </div>
            </div>

            {idx === 0 && (
              <div className="mt-5">
                <p className="text-[14px] text-[var(--text-secondary)]">
                  {tc.description}
                </p>
                <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-4 font-mono text-[13px] leading-relaxed text-[var(--text-primary)]">
                  {tc.code}
                </pre>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => updateStatus(tc.id, "ACCEPTED")}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateStatus(tc.id, "REJECTED")}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </AppShell>
  );
}
