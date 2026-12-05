"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, ButtonLink } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";
import { statusBadgeStyle } from "@/lib/mock-data";

const INITIAL_CODE = `import { verifyToken } from './session';
import { makeToken } from './helpers';

test('rejects expired token', () => {
  const token = makeToken({ expired: true });
  expect(() => verifyToken(token)).toThrow('expired');
});

test('accepts a valid token', () => {
  const token = makeToken({ expired: false });
  expect(verifyToken(token)).toBeTruthy();
});`;

export default function TestCaseReviewPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";

  const [code, setCode] = useState(INITIAL_CODE);
  const [status, setStatus] = useState<"PENDING REVIEW" | "ACCEPTED" | "REJECTED">("PENDING REVIEW");
  const [savedMsg, setSavedMsg] = useState("");

  const lines = code.split("\n");

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Test Case Review`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Test Case Review
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Rejects expired token · TG-01
          </p>
        </div>
        <ButtonLink
          href={`/repositories/${repoId}/pull-requests/${prId}/analysis/tests`}
          variant="ghost"
          size="sm"
        >
          Back to Test Cases
        </ButtonLink>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="review" />

      {/* Developer approval banner */}
      <div className="glass-panel mt-6 flex items-center gap-3 rounded-2xl px-5 py-3.5 text-[14px] text-[var(--text-primary)]">
        <Icon name="shield" size={18} className="shrink-0 text-[#22d3ee]" />
        <span>
          Developer approval is required before a generated test can be executed.
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Test Information */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-5 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Test Information
          </h2>
          <div className="mt-5 space-y-3.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Related test gap
              </span>
              <span className="font-mono text-[var(--text-primary)]">TG-01</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">
                Affected function
              </span>
              <span className="font-mono text-[var(--text-primary)]">
                verifyToken
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Review status</span>
              <Badge style={statusBadgeStyle(status)}>{status}</Badge>
            </div>
          </div>

          <div className="mt-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              INPUT PARAMETERS
            </div>
            <pre className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-primary)]">
              token = makeToken({"{"} expired: true {"}"})
            </pre>
          </div>

          <div className="mt-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              EXPECTED OUTPUT
            </div>
            <pre className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-3 font-mono text-[12px] text-[var(--text-primary)]">
              throws AuthError(&quot;expired&quot;)
            </pre>
          </div>

          <div className="mt-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              AI EXPLANATION
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              The new expiry branch is not exercised by any existing test. This
              case passes an expired token and checks that verification fails
              with a clear error.
            </p>
          </div>
        </div>

        {/* Right Editable Code Editor */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              session.test.js
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              GENERATED CODE
            </span>
          </div>

          <div className="mt-4 flex overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] font-mono text-[13px] leading-6">
            <div className="select-none border-r border-[var(--border-subtle)] px-3 py-3 text-right text-[var(--text-muted)]">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              aria-label="Test case code editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={Math.max(12, lines.length)}
              className="w-full resize-none bg-transparent p-3 text-[var(--text-primary)] focus:outline-none"
            />
          </div>

          {savedMsg && (
            <div className="mt-3 text-[13px] text-[#22d3ee]">{savedMsg}</div>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setStatus("ACCEPTED");
                setSavedMsg("Test accepted and queued for execution.");
              }}
            >
              Accept Test
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => setSavedMsg("Edited test code saved.")}
            >
              Save Edited Test
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                setStatus("REJECTED");
                setSavedMsg("Test rejected.");
              }}
            >
              Reject Test
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
