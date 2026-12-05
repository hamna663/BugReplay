"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, StatCard } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import {
  ExecutionLogDrawer,
  ExportReportModal,
} from "@/components/ui/ModalsAndStates";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";
import { TEST_EXECUTIONS, statusBadgeStyle } from "@/lib/mock-data";

export default function TestExecutionResultsPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";

  const [statusTab, setStatusTab] = useState("All");
  const [selectedId, setSelectedId] = useState(TEST_EXECUTIONS[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const visible = TEST_EXECUTIONS.filter((t) => {
    if (statusTab === "All") return true;
    if (statusTab === "Passed") return t.status === "PASSED";
    if (statusTab === "Failed") return t.status === "FAILED";
    if (statusTab === "Timeouts") return t.status === "TIMEOUT";
    if (statusTab === "Errors") return t.status === "ERROR";
    return true;
  });

  const active =
    TEST_EXECUTIONS.find((t) => t.id === selectedId) ?? TEST_EXECUTIONS[0];

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Test Results`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Test Execution Results
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Execution E-044 · 14 Nov 2026 · 14:12
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setExportOpen(true)}>
            Export Results
          </Button>
          <Button variant="primary" size="sm" iconLeft="play">
            Run Approved Tests
          </Button>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="execution" />

      {/* 5 Stat Cards */}
      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon="flask" value={12} label="TOTAL TESTS" />
        <StatCard icon="check" value={9} label="PASSED" />
        <StatCard icon="x" value={2} label="FAILED" />
        <StatCard icon="clock" value={0} label="TIMEOUTS" />
        <StatCard icon="bug" value={1} label="ERRORS" />
      </div>

      {/* Status Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-7 border-b border-[var(--border-subtle)]">
        {["All", "Passed", "Failed", "Timeouts", "Errors"].map((tab) => {
          const isActive = statusTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`relative pb-3 text-[14px] font-medium ${
                isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Table + Side Drawer Panel */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="glass-panel overflow-x-auto rounded-2xl lg:col-span-7">
          <table className="w-full min-w-[540px] text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="px-4 py-3">TEST NAME</th>
                <th className="px-4 py-3">FILE</th>
                <th className="px-4 py-3">STATUS</th>
                <th className="px-4 py-3">TIME</th>
                <th className="px-4 py-3">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
              {visible.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className={`cursor-pointer transition-colors ${
                    t.id === active.id
                      ? "bg-[#0891b2]/15"
                      : "hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <td className="px-4 py-3.5 font-medium text-[var(--text-primary)]">
                    {t.name}
                  </td>
                  <td className="px-4 py-3.5 text-[var(--text-secondary)]">
                    {t.file}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge style={statusBadgeStyle(t.status)}>{t.status}</Badge>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[13px] text-[var(--text-secondary)]">
                    {t.duration}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(t.id);
                        setDrawerOpen(true);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
                    >
                      <span>View Logs</span>
                      <Icon name="arrow" size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-[14px] text-[var(--text-secondary)]"
                  >
                    No tests in this status category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Inline Test Details Panel */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-5 lg:self-start">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Test Details
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              DRAWER
            </span>
          </div>

          <div className="mt-5 space-y-3 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Test</span>
              <span className="font-medium text-[var(--text-primary)]">
                {active.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Status</span>
              <Badge style={statusBadgeStyle(active.status)}>
                {active.status}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Duration</span>
              <span className="font-mono text-[var(--text-primary)]">
                {active.duration}
              </span>
            </div>
          </div>

          <div className="mt-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              EXPECTED
            </div>
            <pre className="mt-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-primary)]">
              {active.expected}
            </pre>
          </div>

          <div className="mt-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              ACTUAL
            </div>
            <pre className="mt-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-secondary)]">
              {active.actual}
            </pre>
          </div>

          {active.stackTrace.length > 0 && (
            <div className="mt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                STACK TRACE
              </div>
              <pre className="mt-1.5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-3 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
                {active.stackTrace.join("\n")}
              </pre>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <Button variant="ghost" size="sm" iconLeft="refresh">
              Re-run
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDrawerOpen(true)}
            >
              Copy Logs
            </Button>
          </div>
        </div>
      </div>

      <ExecutionLogDrawer
        open={drawerOpen}
        data={{
          testName: active.name,
          status: active.status,
          duration: active.duration,
          expected: active.expected,
          actual: active.actual,
          stackTrace: active.stackTrace,
          logs: active.logs,
        }}
        onClose={() => setDrawerOpen(false)}
      />

      <ExportReportModal
        open={exportOpen}
        title="Export Test Execution Results"
        onClose={() => setExportOpen(false)}
      />
    </AppShell>
  );
}
