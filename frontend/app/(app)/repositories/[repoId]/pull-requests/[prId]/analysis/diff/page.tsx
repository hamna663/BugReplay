"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import {
  AnalysisContextBar,
  AnalysisTabs,
} from "@/components/app/AnalysisChrome";

const DIFF_FILES = [
  {
    name: "auth/session.js",
    summary: "+24 −6",
    rows: [
      { leftNum: "1", left: "function verifyToken(token) {", rightNum: "1", right: "function verifyToken(token) {", type: "ctx" },
      { leftNum: "2", left: "  return jwt.verify(token, SECRET);", rightNum: "2", right: "  const payload = jwt.verify(token, SECRET);", type: "mod" },
      { leftNum: "", left: "", rightNum: "3", right: "  if (payload.exp * 1000 < Date.now()) {", type: "add" },
      { leftNum: "", left: "", rightNum: "4", right: "    throw new AuthError('expired');", type: "add" },
      { leftNum: "", left: "", rightNum: "5", right: "  }", type: "add" },
      { leftNum: "", left: "", rightNum: "6", right: "  return payload;", type: "add" },
      { leftNum: "3", left: "}", rightNum: "7", right: "}", type: "ctx" },
    ],
  },
  {
    name: "auth/token.js",
    summary: "+18 −4",
    rows: [
      { leftNum: "10", left: "export async function refreshToken(rt) {", rightNum: "10", right: "export async function refreshToken(rt) {", type: "ctx" },
      { leftNum: "11", left: "  return api.post('/refresh', { rt });", rightNum: "11", right: "  const res = await api.post('/refresh', { rt });", type: "mod" },
      { leftNum: "", left: "", rightNum: "12", right: "  if (res.status === 401) throw new AuthError('refresh_failed');", type: "add" },
      { leftNum: "12", left: "}", rightNum: "13", right: "}", type: "ctx" },
    ],
  },
  {
    name: "components/LoginForm.jsx",
    summary: "+12 −2",
    rows: [
      { leftNum: "22", left: "const handleSubmit = (e) => {", rightNum: "22", right: "const handleSubmit = (e) => {", type: "ctx" },
      { leftNum: "23", left: "  onLogin(email, password);", rightNum: "23", right: "  if (!email.trim()) return setError('Email required');", type: "mod" },
      { leftNum: "", left: "", rightNum: "24", right: "  onLogin(email.trim(), password);", type: "add" },
      { leftNum: "24", left: "};", rightNum: "25", right: "};", type: "ctx" },
    ],
  },
  {
    name: "api/client.js",
    summary: "+15 −3",
    rows: [
      { leftNum: "8", left: "export function postLogin(body) {", rightNum: "8", right: "export function postLogin(body, signal) {", type: "mod" },
      { leftNum: "9", left: "  return fetch('/login', { method: 'POST', body });", rightNum: "9", right: "  return fetch('/login', { method: 'POST', body, signal });", type: "mod" },
      { leftNum: "10", left: "}", rightNum: "10", right: "}", type: "ctx" },
    ],
  },
  {
    name: "auth/legacy.js",
    summary: "+0 −17",
    rows: [
      { leftNum: "1", left: "export function deprecatedCheck() { return true; }", rightNum: "", right: "", type: "del" },
    ],
  },
];

export default function DiffViewerPage() {
  const params = useParams<{ repoId: string; prId: string }>();
  const repoId = params?.repoId || "frontend-app";
  const prId = params?.prId || "24";
  const [fileIdx, setFileIdx] = useState(0);
  const current = DIFF_FILES[fileIdx];

  return (
    <AppShell breadcrumb={`Repositories / ${repoId} / PR #${prId} / Code Changes`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Code Changes
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            PR #{prId} – Update authentication
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setFileIdx((i) => Math.max(0, i - 1))}
            disabled={fileIdx === 0}
          >
            Previous File
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              setFileIdx((i) => Math.min(DIFF_FILES.length - 1, i + 1))
            }
            disabled={fileIdx === DIFF_FILES.length - 1}
          >
            Next File
          </Button>
        </div>
      </div>

      <AnalysisContextBar repoId={repoId} prId={prId} />
      <AnalysisTabs repoId={repoId} prId={prId} active="diff" />

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Modified Files Sidebar */}
        <div className="glass-panel rounded-[20px] p-5 lg:col-span-3 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Modified Files
          </h2>
          <div className="mt-4 space-y-1.5">
            {DIFF_FILES.map((f, idx) => {
              const active = idx === fileIdx;
              return (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => setFileIdx(idx)}
                  className={`flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left font-mono text-[13px] transition-colors ${
                    active
                      ? "btn-primary-gradient text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <Icon name="doc" size={15} />
                  <span className="truncate">{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side-by-Side Diff Viewer */}
        <div className="glass-panel overflow-hidden rounded-[20px] lg:col-span-9">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-5 py-3.5">
            <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">
              {current.name} · {current.summary}
            </span>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[680px] divide-y divide-[var(--border-subtle)] font-mono text-[12px]">
              {current.rows.map((r, i) => (
                <div key={i} className="grid grid-cols-2">
                  {/* Left (Old) */}
                  <div
                    className={`flex items-center gap-3 border-r border-[var(--border-subtle)] px-4 py-2 ${
                      r.type === "mod" || r.type === "del"
                        ? "bg-rose-500/10"
                        : ""
                    }`}
                  >
                    <span className="w-6 shrink-0 text-right text-[var(--text-muted)]">
                      {r.leftNum}
                    </span>
                    <span className="w-3 shrink-0 text-rose-400">
                      {r.type === "mod" || r.type === "del" ? "−" : ""}
                    </span>
                    <span className="whitespace-pre text-[var(--text-secondary)]">
                      {r.left}
                    </span>
                  </div>

                  {/* Right (New) */}
                  <div
                    className={`flex items-center gap-3 px-4 py-2 ${
                      r.type === "add" || r.type === "mod"
                        ? "bg-[#0f9488]/15"
                        : ""
                    }`}
                  >
                    <span className="w-6 shrink-0 text-right text-[var(--text-muted)]">
                      {r.rightNum}
                    </span>
                    <span className="w-3 shrink-0 text-[#22d3ee]">
                      {r.type === "add" || r.type === "mod" ? "+" : ""}
                    </span>
                    <span className="whitespace-pre text-[var(--text-primary)]">
                      {r.right}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
