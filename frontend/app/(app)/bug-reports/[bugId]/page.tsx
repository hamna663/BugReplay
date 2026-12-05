"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, ButtonLink } from "@/components/ui/Primitives";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import { BUG_REPORTS, statusBadgeStyle } from "@/lib/mock-data";

export default function BugReportDetailsPage() {
  const params = useParams<{ bugId: string }>();
  const bugId = params?.bugId || "BUG-014";
  const bug = BUG_REPORTS.find((b) => b.id === bugId) ?? BUG_REPORTS[0];
  const [exportOpen, setExportOpen] = useState(false);
  const [replaying, setReplaying] = useState(false);

  return (
    <AppShell breadcrumb={`Bug Reports / ${bug.id}`}>
      {/* Header Panel */}
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-[20px] p-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[26px] font-bold text-[var(--text-primary)]">
              {bug.id} · {bug.title}
            </h1>
            <Badge style={statusBadgeStyle(bug.status)}>{bug.status}</Badge>
          </div>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            {bug.repoName} · PR {bug.prNumber} · Detected {bug.detectedDate}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
            Export Markdown
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
            Export PDF
          </Button>
          <ButtonLink
            href={`/repositories/${bug.repoId}/pull-requests/${bug.prNumber.replace("#", "")}/analysis`}
            variant="ghost"
            size="sm"
          >
            View Related Analysis
          </ButtonLink>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setReplaying(true);
              setTimeout(() => setReplaying(false), 900);
            }}
          >
            {replaying ? "Reproducing…" : "Reproduce Again"}
          </Button>
        </div>
      </div>

      {/* 2-Column Content */}
      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Bug Information
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {bug.description}
            </p>
            <div className="mt-5 space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Affected file
                </span>
                <span className="font-mono text-[var(--text-primary)]">
                  {bug.file}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Affected function
                </span>
                <span className="font-mono text-[var(--text-primary)]">
                  {bug.fn}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Related test gap
                </span>
                <span className="font-mono text-[var(--text-primary)]">
                  {bug.gapId}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Related Test
            </h2>
            <div className="mt-5 space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">Test</span>
                <span className="font-mono text-[var(--text-primary)]">
                  {bug.relatedTest}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">Status</span>
                <Badge style="outline">FAILED</Badge>
              </div>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
              {`expected: ${bug.expected}\nactual:   ${bug.actual}`}
            </pre>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Reproduction Information
            </h2>
            <div className="mt-5 space-y-3 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">
                  Consistency
                </span>
                <span className="font-mono font-bold text-[var(--text-primary)]">
                  {bug.consistency}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">Attempts</span>
                <span className="text-[var(--text-primary)]">
                  {bug.attemptsSummary}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {bug.steps.map((step, i) => (
                <div key={step} className="flex items-center gap-3 text-[14px]">
                  <span className="icon-tile-gradient flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold">
                    {i + 1}
                  </span>
                  <span className="text-[var(--text-primary)]">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Technical Details
            </h2>
            {bug.stackTrace.length > 0 && (
              <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
                {bug.stackTrace.join("\n")}
              </pre>
            )}
            <p className="mt-4 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {bug.aiExplanation}
            </p>
          </div>
        </div>
      </div>

      <ExportReportModal
        open={exportOpen}
        title={`Export ${bug.id}`}
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
