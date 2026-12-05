"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Primitives";
import {
  DisconnectRepoModal,
  ExecutionLogDrawer,
  ExportReportModal,
  UIStateCard,
} from "@/components/ui/ModalsAndStates";

export default function UIStatesPage() {
  const [disconnectOpen, setDisconnectOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <AppShell breadcrumb="UI States & Modals">
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Reusable Modals, Drawers &amp; UI States
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          Interactive component states from the BugReplay design system
        </p>
      </div>

      {/* Modal & Drawer triggers */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass-panel flex flex-col justify-between rounded-[20px] p-6">
          <div>
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Disconnect Repository Modal
            </h2>
            <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
              Confirmation dialog shown before revoking GitHub credentials for a
              repository.
            </p>
          </div>
          <div className="mt-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDisconnectOpen(true)}
            >
              Open Disconnect Modal
            </Button>
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-[20px] p-6">
          <div>
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Export Report Modal
            </h2>
            <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
              Choose PDF or Markdown export format for bug reports and handover
              records.
            </p>
          </div>
          <div className="mt-5">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setExportOpen(true)}
            >
              Open Export Modal
            </Button>
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-[20px] p-6">
          <div>
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              Test Execution Log Drawer
            </h2>
            <p className="mt-2 text-[14px] text-[var(--text-secondary)]">
              Slide-over drawer displaying test status, console output, and stack
              trace.
            </p>
          </div>
          <div className="mt-5">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDrawerOpen(true)}
            >
              Open Execution Drawer
            </Button>
          </div>
        </div>
      </div>

      {/* 4 UI State Cards matching Figma 44 */}
      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <UIStateCard
          kind="empty"
          title="No repositories connected yet."
          actionLabel="Connect Repository"
          actionHref="/repositories/connect"
        />
        <UIStateCard
          kind="error"
          title="GitHub connection failed. Check your authorization and try again."
          actionLabel="Retry"
          actionHref="/repositories/connect"
        />
        <UIStateCard
          kind="success"
          title="Repository connected successfully."
          actionLabel="Open Repository"
          actionHref="/repositories/frontend-app"
        />
        <UIStateCard
          kind="permission"
          title="Access denied. Your role cannot perform this action."
          actionLabel="Back to Dashboard"
          actionHref="/dashboard"
        />
      </div>

      <DisconnectRepoModal
        open={disconnectOpen}
        repoName="FRONTEND-APP"
        onClose={() => setDisconnectOpen(false)}
      />
      <ExportReportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
      />
      <ExecutionLogDrawer
        open={drawerOpen}
        data={{
          testName: "rejects expired token",
          status: "FAILED",
          duration: "0.21s",
          expected: 'AuthError("expired")',
          actual: '{ sub: "42" }',
          stackTrace: ["at verifyToken (session.js:2)"],
        }}
        onClose={() => setDrawerOpen(false)}
      />
    </AppShell>
  );
}
