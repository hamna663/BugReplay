"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button, ButtonLink, StatCard } from "@/components/ui/Primitives";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";

export default function AnalysisSummaryPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";
  const base = `/repositories/${repoId}/pull-requests/${prId}/analysis`;
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Summary`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Analysis Summary
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Analysis A-102 · {repoId} · PR #{prId} · Completed
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
            Export Results
          </Button>
          <ButtonLink href="/bug-reports/BUG-014" variant="ghost" size="sm">
            Generate Bug Report
          </ButtonLink>
          <ButtonLink
            href="/handover/HR-007"
            variant="primary"
            size="sm"
            iconRight="arrow"
          >
            Generate Handover Record
          </ButtonLink>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="summary" />

      {/* 8 Stat Cards in 2 rows of 4 */}
      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="doc" value={8} label="FILES ANALYZED" />
        <StatCard icon="scan" value={5} label="TEST GAPS" />
        <StatCard icon="flask" value={12} label="GENERATED TESTS" />
        <StatCard icon="check" value={9} label="ACCEPTED TESTS" />
        <StatCard icon="play" value={9} label="PASSED TESTS" />
        <StatCard icon="x" value={3} label="FAILED TESTS" />
        <StatCard icon="bug" value={2} label="DETECTED BUGS" />
        <StatCard icon="target" value={1} label="REPRODUCED BUGS" />
      </div>

      {/* 3-card Summary Row 1 */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Pull Request Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            Adds expiry validation to verifyToken, clears stored sessions on
            logout and handles refresh failures.
          </p>
        </div>
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Code Changes Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            8 files changed, 14 functions modified, 148 lines added and 32
            removed.
          </p>
        </div>
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Test Gap Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            5 gaps found: 2 high, 2 medium and 1 low confidence. 1 gap was
            rejected by the reviewer.
          </p>
        </div>
      </div>

      {/* 3-card Summary Row 2 */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Generated Test Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            12 tests generated. 9 accepted, 1 rejected and 2 still pending
            review.
          </p>
        </div>
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Test Execution Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            9 passed, 2 failed, 1 error and no timeouts across 12 executed
            tests.
          </p>
        </div>
        <div className="glass-panel rounded-[20px] p-6">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Bug Reproduction Summary
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            BUG-014 reproduced in 3 of 3 attempts. BUG-015 is still being
            investigated.
          </p>
        </div>
      </div>

      {/* AI Technical Explanation */}
      <div className="glass-panel mt-6 rounded-[20px] p-6">
        <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
          AI Technical Explanation
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          The failing tests share one root cause: verifyToken returns the
          decoded payload without checking the exp claim. Adding an explicit
          expiry comparison before returning, and covering it with the generated
          tests, removes the regression risk.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href={`${base}/test-gaps`} variant="ghost" size="sm">
          View Test Gaps
        </ButtonLink>
        <ButtonLink href={`${base}/execution`} variant="ghost" size="sm">
          View Test Results
        </ButtonLink>
        <ButtonLink href="/bug-reports" variant="ghost" size="sm">
          View Bug Reports
        </ButtonLink>
      </div>

      <ExportReportModal
        open={exportOpen}
        title="Export Analysis Summary"
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
