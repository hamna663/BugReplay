"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { RepoTabs, useRepo } from "@/components/app/RepoTabs";

interface FileItem {
  path: string;
  name: string;
  indent: number;
  kind: "folder" | "file";
  language?: string;
  functions?: string;
  imports?: string;
  relatedTests?: string;
  gaps?: number;
  code?: string[];
}

const TREE: FileItem[] = [
  { path: "src", name: "src", indent: 0, kind: "folder" },
  { path: "src/auth", name: "auth", indent: 1, kind: "folder" },
  {
    path: "auth/session.js",
    name: "session.js",
    indent: 2,
    kind: "file",
    language: "JAVASCRIPT",
    functions: "verifyToken, clearSession",
    imports: "jsonwebtoken, storage",
    relatedTests: "session.test.js",
    gaps: 2,
    code: [
      "export function verifyToken(token) {",
      "  return jwt.verify(token, SECRET);",
      "}",
      "",
      "export function clearSession() {",
      '  storage.remove("session");',
      "}",
    ],
  },
  {
    path: "auth/token.js",
    name: "token.js",
    indent: 2,
    kind: "file",
    language: "JAVASCRIPT",
    functions: "refreshToken, decodeToken",
    imports: "client, storage",
    relatedTests: "token.test.js",
    gaps: 1,
    code: [
      "export async function refreshToken(rt) {",
      '  const res = await client.post("/refresh", { rt });',
      "  return res.data;",
      "}",
    ],
  },
  { path: "src/components", name: "components", indent: 1, kind: "folder" },
  {
    path: "components/LoginForm.jsx",
    name: "LoginForm.jsx",
    indent: 2,
    kind: "file",
    language: "JAVASCRIPT",
    functions: "LoginForm, handleSubmit",
    imports: "session, client",
    relatedTests: "LoginForm.test.jsx",
    gaps: 1,
    code: [
      "export function LoginForm({ onSuccess }) {",
      "  function handleSubmit(e) { e.preventDefault(); }",
      "  return <form onSubmit={handleSubmit} />;",
      "}",
    ],
  },
  { path: "src/api", name: "api", indent: 1, kind: "folder" },
  {
    path: "api/client.js",
    name: "client.js",
    indent: 2,
    kind: "file",
    language: "JAVASCRIPT",
    functions: "postLogin, getProfile",
    imports: "fetch, storage",
    relatedTests: "client.test.js",
    gaps: 1,
    code: [
      "export async function postLogin(credentials) {",
      '  return fetch("/api/login", { method: "POST", body: JSON.stringify(credentials) });',
      "}",
    ],
  },
  { path: "tests", name: "tests", indent: 0, kind: "folder" },
  {
    path: "tests/session.test.js",
    name: "session.test.js",
    indent: 1,
    kind: "file",
    language: "JAVASCRIPT",
    functions: "test('valid token')",
    imports: "session",
    relatedTests: "—",
    gaps: 0,
    code: [
      "import { verifyToken } from '../src/auth/session';",
      "test('accepts valid token', () => {",
      "  expect(verifyToken(validToken)).toBeTruthy();",
      "});",
    ],
  },
  {
    path: "package.json",
    name: "package.json",
    indent: 0,
    kind: "file",
    language: "JSON",
    functions: "scripts, dependencies",
    imports: "—",
    relatedTests: "—",
    gaps: 0,
    code: ['{ "name": "frontend-app", "scripts": { "test": "vitest" } }'],
  },
];

export default function RepositoryArchitecturePage() {
  const params = useParams<{ repoId: string }>();
  const repo = useRepo(params?.repoId || "frontend-app");
  const [search, setSearch] = useState("");
  const [selectedPath, setSelectedPath] = useState("auth/session.js");

  const activeFile =
    TREE.find((f) => f.path === selectedPath && f.kind === "file") ?? TREE[2];

  const visibleTree = TREE.filter(
    (f) => !search.trim() || f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell breadcrumb={`Repositories / ${repo.name} / Architecture`}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Architecture
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Explore the structure of {repo.name}
          </p>
        </div>
        <Button variant="ghost" size="sm" iconLeft="refresh">
          Refresh
        </Button>
      </div>

      <RepoTabs repoId={repo.id} active="architecture" />

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* File Explorer */}
        <div className="glass-panel rounded-[20px] p-5 lg:col-span-3">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            File Explorer
          </h2>
          <div className="mt-4 flex h-9 items-center rounded-[10px] border border-[var(--border-input)] bg-[var(--surface-input)] px-3">
            <Icon name="scan" size={14} className="mr-2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search files…"
              className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>

          <div className="mt-4 space-y-1">
            {visibleTree.map((item) => {
              const isSelected = item.path === activeFile.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => item.kind === "file" && setSelectedPath(item.path)}
                  style={{ paddingLeft: `${8 + item.indent * 16}px` }}
                  className={`flex h-[33px] w-full items-center gap-2 rounded-lg pr-2 text-left font-mono text-[13px] transition-colors ${
                    item.kind === "file" ? "cursor-pointer" : "cursor-default"
                  } ${
                    isSelected
                      ? "btn-primary-gradient text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <Icon
                    name={item.kind === "folder" ? "folder" : "doc"}
                    size={15}
                  />
                  <span className="truncate">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Dependency Graph + Code Preview */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
              {activeFile.path}
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              DEPENDENCY GRAPH
            </span>
          </div>

          {/* Interactive Dependency Graph */}
          <div className="relative mt-5 h-[240px] w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
            <svg
              viewBox="0 0 520 220"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <line x1="95" y1="38" x2="255" y2="110" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="95" y1="180" x2="255" y2="110" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="425" y1="38" x2="255" y2="110" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="425" y1="180" x2="255" y2="110" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.5" />
            </svg>

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedPath("auth/token.js")}
                  className="cursor-pointer rounded-xl border border-white/25 bg-[#2563eb]/85 px-3.5 py-2 font-mono text-[12px] text-white"
                >
                  token.js
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPath("components/LoginForm.jsx")}
                  className="cursor-pointer rounded-xl border border-white/25 bg-[#2563eb]/85 px-3.5 py-2 font-mono text-[12px] text-white"
                >
                  LoginForm.jsx
                </button>
              </div>

              <div className="flex justify-center">
                <span className="btn-primary-gradient rounded-xl px-4 py-2 font-mono text-[12px] font-medium">
                  {activeFile.name}
                </span>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedPath("api/client.js")}
                  className="cursor-pointer rounded-xl border border-white/25 bg-[#2563eb]/85 px-3.5 py-2 font-mono text-[12px] text-white"
                >
                  client.js
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPath("tests/session.test.js")}
                  className="cursor-pointer rounded-xl border border-white/25 bg-[#2563eb]/85 px-3.5 py-2 font-mono text-[12px] text-white"
                >
                  session.test.js
                </button>
              </div>
            </div>
          </div>

          {/* Code Block */}
          <pre className="mt-5 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-code)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {(activeFile.code ?? []).join("\n")}
          </pre>
        </div>

        {/* File Information */}
        <div className="glass-panel rounded-[20px] p-6 lg:col-span-3 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            File Information
          </h2>
          <div className="mt-5 space-y-4 text-[13px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--text-secondary)]">Language</span>
              <Badge style="blue">{activeFile.language || "JAVASCRIPT"}</Badge>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[var(--text-secondary)]">Functions</span>
              <span className="text-right text-[var(--text-primary)]">
                {activeFile.functions}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[var(--text-secondary)]">Imports</span>
              <span className="text-right text-[var(--text-primary)]">
                {activeFile.imports}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[var(--text-secondary)]">Related tests</span>
              <span className="text-right text-[var(--text-primary)]">
                {activeFile.relatedTests}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[var(--text-secondary)]">Test gaps</span>
              <Badge style="outline">{activeFile.gaps ?? 0} GAPS</Badge>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
