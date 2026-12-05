"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button, IconTile } from "@/components/ui/Primitives";
import { ExportReportModal } from "@/components/ui/ModalsAndStates";
import { HANDOVER_RECORDS } from "@/lib/mock-data";

export default function HandoverRecordDetailsPage() {
  const params = useParams<{ recordId: string }>();
  const recordId = params?.recordId || "HR-007";
  const record =
    HANDOVER_RECORDS.find((r) => r.id === recordId) ?? HANDOVER_RECORDS[0];
  const [copied, setCopied] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const handleCopy = () => {
    const md = `# ${record.title} (${record.id})\n\n${record.prSummary}\n\n${record.testGapInfo}\n\n${record.bugInfo}\n\n${record.technicalExplanation}`;
    navigator.clipboard?.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <AppShell breadcrumb={`Knowledge Handover / ${record.id}`}>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            {record.title}
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            {record.id} · {record.repoName} · PR {record.prNumber} · Created{" "}
            {record.createdDate}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy Content"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
            Export Markdown
          </Button>
          <Button variant="primary" size="sm" onClick={() => setExportOpen(true)}>
            Export PDF
          </Button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 6 Numbered Sections */}
        <div className="space-y-5 lg:col-span-8">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              1 · General Information
            </h2>
            <div className="mt-4 space-y-3 text-[13px]">
              {[
                ["Repository", record.repoName],
                ["Pull Request", record.prNumber],
                ["Date", record.createdDate],
                ["Analysis session", record.analysisId],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">{k}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              2 · Pull Request Summary
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {record.prSummary}
            </p>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              3 · Test Gap Information
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {record.testGapInfo}
            </p>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              4 · Bug Information
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {record.bugInfo}
            </p>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              5 · Reproduction Instructions
            </h2>
            <div className="mt-4 space-y-3">
              {record.reproductionSteps.map((step, i) => (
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
              6 · Technical Explanation
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {record.technicalExplanation}
            </p>
          </div>
        </div>

        {/* Right Metadata & Related */}
        <div className="space-y-6 lg:col-span-4 lg:self-start">
          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Record Metadata
            </h2>
            <div className="mt-4 space-y-3 text-[13px]">
              {[
                ["Record ID", record.id],
                ["Created by", record.createdBy],
                ["Format", "PDF / Markdown"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">{k}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[20px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Related
            </h2>
            <div className="mt-4 space-y-3">
              <Link
                href={`/repositories/${record.repoId}/pull-requests/${record.prNumber.replace("#", "")}`}
                className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[#22d3ee]"
              >
                <IconTile icon="pr" size="sm" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    Pull Request {record.prNumber}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    Open
                  </div>
                </div>
              </Link>
              <Link
                href="/bug-reports/BUG-014"
                className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[#22d3ee]"
              >
                <IconTile icon="bug" size="sm" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    BUG-014
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    Open
                  </div>
                </div>
              </Link>
              <Link
                href={`/repositories/${record.repoId}/pull-requests/${record.prNumber.replace("#", "")}/analysis`}
                className="flex items-center gap-3.5 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3.5 hover:border-[#22d3ee]"
              >
                <IconTile icon="clock" size="sm" />
                <div>
                  <div className="text-[14px] font-medium text-[var(--text-primary)]">
                    Analysis {record.analysisId}
                  </div>
                  <div className="text-[12px] text-[var(--text-secondary)]">
                    Open
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ExportReportModal
        open={exportOpen}
        title={`Export ${record.id}`}
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
