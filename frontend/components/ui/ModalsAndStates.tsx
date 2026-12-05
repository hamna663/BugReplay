"use client";

import React, { useState } from "react";
import { Badge, Button, ButtonLink, IconTile } from "@/components/ui/Primitives";

/* ── Disconnect Repository Modal (Screen 44) ──────────────────────────────── */
export function DisconnectRepoModal({
  open,
  repoName = "FRONTEND-APP",
  onClose,
  onConfirm,
}: {
  open: boolean;
  repoName?: string;
  onClose: () => void;
  onConfirm?: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disconnect-modal-title"
    >
      <div className="glass-elevated w-full max-w-[460px] rounded-3xl p-8">
        <div className="flex items-start justify-between">
          <IconTile icon="x" size="md" />
          <Badge style="muted">{repoName}</Badge>
        </div>
        <h3
          id="disconnect-modal-title"
          className="mt-5 font-display text-[24px] font-bold text-[var(--text-primary)]"
        >
          Disconnect Repository?
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Stored access credentials will be deleted. Analysis history stays
          available.
        </p>
        <div className="mt-7 flex items-center gap-3">
          <Button variant="ghost" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onConfirm?.();
              onClose();
            }}
            className="flex-1"
          >
            Disconnect
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ── Export Report Modal (Screen 44) ──────────────────────────────────────── */
export function ExportReportModal({
  open,
  title = "Export Report",
  onClose,
  onExport,
}: {
  open: boolean;
  title?: string;
  onClose: () => void;
  onExport?: (format: "pdf" | "markdown") => void;
}) {
  const [format, setFormat] = useState<"pdf" | "markdown">("pdf");
  const [exported, setExported] = useState(false);

  if (!open) return null;

  const handleExport = () => {
    setExported(true);
    onExport?.(format);
    setTimeout(() => {
      setExported(false);
      onClose();
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="glass-elevated w-full max-w-[460px] rounded-3xl p-8">
        <IconTile icon="download" size="md" />
        <h3
          id="export-modal-title"
          className="mt-5 font-display text-[24px] font-bold text-[var(--text-primary)]"
        >
          {title}
        </h3>
        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={() => setFormat("pdf")}
            className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all ${
              format === "pdf"
                ? "border-[#22d3ee] bg-[#0891b2]/15"
                : "border-[var(--border-card)] bg-[var(--surface-subtle)]"
            }`}
          >
            <div>
              <div className="font-display text-[16px] font-bold text-[var(--text-primary)]">
                PDF
              </div>
              <div className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                Formatted document
              </div>
            </div>
            {format === "pdf" && <Badge style="solid">SELECTED</Badge>}
          </button>

          <button
            type="button"
            onClick={() => setFormat("markdown")}
            className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all ${
              format === "markdown"
                ? "border-[#22d3ee] bg-[#0891b2]/15"
                : "border-[var(--border-card)] bg-[var(--surface-subtle)]"
            }`}
          >
            <div>
              <div className="font-display text-[16px] font-bold text-[var(--text-primary)]">
                Markdown
              </div>
              <div className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                Plain text for repositories and wikis
              </div>
            </div>
            {format === "markdown" && <Badge style="solid">SELECTED</Badge>}
          </button>
        </div>

        <div className="mt-7 flex items-center gap-3">
          <Button variant="primary" onClick={handleExport} className="flex-1">
            {exported ? "Exported!" : "Export"}
          </Button>
          <Button variant="ghost" onClick={onClose} className="flex-1">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ── Execution Log Drawer (Screens 31 & 44) ───────────────────────────────── */
export interface ExecutionLogData {
  testName: string;
  status: "PASSED" | "FAILED" | "ERROR" | "TIMEOUT";
  duration: string;
  stackTrace?: string[];
  expected?: string;
  actual?: string;
  logs?: string[];
}

export function ExecutionLogDrawer({
  open,
  data,
  onClose,
}: {
  open: boolean;
  data: ExecutionLogData | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  if (!open || !data) return null;

  const badgeStyle =
    data.status === "PASSED"
      ? "solid"
      : data.status === "ERROR"
        ? "blue"
        : "outline";

  const copyLogs = () => {
    const text = [
      `Test: ${data.testName}`,
      `Status: ${data.status}`,
      `Duration: ${data.duration}`,
      ...(data.logs ?? []),
      ...(data.stackTrace ?? []),
    ].join("\n");
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Execution Log Drawer"
    >
      <div className="glass-elevated flex h-full w-full max-w-[440px] flex-col justify-between overflow-y-auto p-6">
        <div>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                DRAWER
              </div>
              <h3 className="font-display text-[20px] font-bold text-[var(--text-primary)]">
                Execution Log
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={copyLogs}>
                {copied ? "Copied" : "Copy Logs"}
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[var(--text-muted)]">Test</span>
              <span className="font-mono font-medium text-[var(--text-primary)]">
                {data.testName}
              </span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[var(--text-muted)]">Status</span>
              <Badge style={badgeStyle}>{data.status}</Badge>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[var(--text-muted)]">Duration</span>
              <span className="font-mono text-[var(--text-primary)]">
                {data.duration}
              </span>
            </div>

            {data.expected && (
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  EXPECTED
                </div>
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-primary)]">
                  {data.expected}
                </pre>
              </div>
            )}

            {data.actual && (
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  ACTUAL
                </div>
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-secondary)]">
                  {data.actual}
                </pre>
              </div>
            )}

            <div>
              <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                CONSOLE OUTPUT
              </div>
              <pre className="overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--surface-code)] p-3 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
                {(
                  data.logs ?? [
                    "> running session.test.js",
                    data.expected ? `expected ${data.expected}` : "> assertion executed",
                    data.actual ? `received ${data.actual}` : "> completed",
                  ]
                ).join("\n")}
              </pre>
            </div>

            {data.stackTrace && data.stackTrace.length > 0 && (
              <div>
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  STACK TRACE
                </div>
                <pre className="overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--surface-code)] p-3 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
                  {data.stackTrace.join("\n")}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Reusable UI State Panels (Screen 44) ─────────────────────────────────── */
export function UIStateCard({
  kind,
  title,
  actionLabel,
  actionHref,
  onAction,
}: {
  kind: "empty" | "error" | "success" | "permission";
  title: string;
  actionLabel: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  const meta = {
    empty: { icon: "scan" as const, tag: "EMPTY STATE", variant: "primary" as const },
    error: { icon: "x" as const, tag: "ERROR STATE", variant: "ghost" as const },
    success: { icon: "check" as const, tag: "SUCCESS STATE", variant: "primary" as const },
    permission: { icon: "lock" as const, tag: "PERMISSION STATE", variant: "ghost" as const },
  }[kind];

  return (
    <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-8 text-center">
      <IconTile icon={meta.icon} size="md" />
      <div className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
        {meta.tag}
      </div>
      <p className="mt-2 max-w-[320px] font-display text-[17px] font-bold text-[var(--text-primary)]">
        {title}
      </p>
      <div className="mt-5">
        {actionHref ? (
          <ButtonLink href={actionHref} variant={meta.variant} size="sm">
            {actionLabel}
          </ButtonLink>
        ) : (
          <Button variant={meta.variant} size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
