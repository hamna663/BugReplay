"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AmbientBackdrop,
  Badge,
  Button,
  ButtonLink,
  FeatureCard,
  IconTile,
  LabelPill,
  SectionHeader,
  StepCard,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

export default function LandingPage() {
  const [testState, setTestState] = useState<"PENDING REVIEW" | "ACCEPTED" | "REJECTED">("PENDING REVIEW");
  const [editing, setEditing] = useState(false);

  return (
    <div className="overflow-x-hidden">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-14 lg:py-20">
        <AmbientBackdrop showOrbits={false} />
        <div className="bg-scanlines pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-70" />

        {/* Decorative Figma Hero Hexagons */}
        <svg
          className="pointer-events-none absolute right-[6%] top-12 hidden h-24 w-28 lg:block"
          viewBox="0 0 110 95"
          aria-hidden="true"
        >
          <polygon
            points="28,2 82,2 108,47 82,93 28,93 2,47"
            fill="rgba(255, 92, 138, 0.12)"
            stroke="rgba(255, 92, 138, 0.78)"
            strokeWidth="1.5"
          />
        </svg>
        <svg
          className="pointer-events-none absolute bottom-12 left-[4%] hidden h-20 w-24 lg:block"
          viewBox="0 0 84 73"
          aria-hidden="true"
        >
          <polygon
            points="21,2 63,2 82,36 63,71 21,71 2,36"
            fill="rgba(34, 211, 238, 0.12)"
            stroke="rgba(34, 211, 238, 0.78)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 lg:px-[120px]">
          {/* Left copy */}
          <div className="max-w-[600px]">
            <LabelPill>AI-POWERED TESTING PLATFORM</LabelPill>
            <h1 className="hero-h1-text mt-6 font-display text-[42px] font-bold leading-[1.06] tracking-tight sm:text-[56px] xl:text-[68px]">
              Find Bugs Before They Reach Production.
            </h1>
            <p className="mt-6 max-w-[540px] text-[17px] leading-relaxed text-[var(--text-secondary)] sm:text-[19px]">
              BugReplay connects to your GitHub repositories, finds missing
              test coverage in every pull request, generates tests with AI and
              reproduces bugs automatically — so nothing slips through.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/dashboard" variant="primary" size="md" iconRight="arrow">
                Get Started
              </ButtonLink>
              <ButtonLink href="/features" variant="ghost" size="md">
                Explore Features
              </ButtonLink>
            </div>

            <div className="mt-8 flex items-center gap-2.5 text-[var(--text-muted)]">
              <Icon name="github" size={18} />
              <span className="font-mono text-[12px] tracking-wider">
                GITHUB-NATIVE &nbsp;·&nbsp; PYTHON &nbsp;·&nbsp; JAVASCRIPT
              </span>
            </div>
          </div>

          {/* Right live Dashboard preview (560x640 proportions) */}
          <div className="relative mx-auto w-full max-w-[560px] sm:px-9 sm:py-14">
            {/* Concentric Orbit Rings & Orbital Nodes */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--orbit-cyan)] opacity-60 sm:h-[440px] sm:w-[440px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--orbit-pink)] opacity-55 sm:h-[560px] sm:w-[560px]"
              aria-hidden="true"
            >
              <span className="absolute -top-1 left-1/3 h-2.5 w-2.5 rounded-full border border-white/80 bg-[#ff5c8a]" />
              <span className="absolute bottom-10 right-6 h-2 w-2 rounded-full border border-white/80 bg-white" />
            </div>
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--orbit-cyan)] opacity-40 sm:block"
              aria-hidden="true"
            />

            {/* Top-right floating card */}
            <div className="glass-elevated relative z-20 mb-4 flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 sm:absolute sm:right-0 sm:top-2 sm:mb-0 sm:w-auto sm:min-w-[270px]">
              <IconTile icon="scan" size="sm" />
              <div>
                <div className="font-display text-[15px] font-bold text-[var(--text-primary)]">
                  Test gap found
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                  auth/session.py · high confidence
                </div>
              </div>
            </div>

            {/* Central Analysis Panel */}
            <div className="glass-elevated relative z-10 rounded-[20px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-20" />
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                    PR #24 · Update authentication
                  </span>
                </div>
                <Badge style="solid">COMPLETED</Badge>
              </div>

              {/* 3 Mini Stats */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: "TEST GAPS", val: "5" },
                  { label: "TESTS RUN", val: "12" },
                  { label: "BUGS FOUND", val: "2" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl bg-[var(--surface-input)] p-3.5"
                  >
                    <div className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {s.label}
                    </div>
                    <div className="mt-1 font-display text-[28px] font-bold leading-none text-[var(--text-primary)]">
                      {s.val}
                    </div>
                  </div>
                ))}
              </div>

              {/* Activity area chart */}
              <div className="mt-5">
                <div className="font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
                  ANALYSIS ACTIVITY
                </div>
                <svg
                  viewBox="0 0 432 96"
                  className="mt-2 h-24 w-full overflow-visible"
                  aria-label="Analysis activity sparkline"
                >
                  <defs>
                    <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0f9488" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#0f9488" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,74 C55,66 95,46 145,52 C195,58 235,28 285,34 C335,40 375,14 432,20 L432,96 L0,96 Z"
                    fill="url(#heroAreaGrad)"
                  />
                  <path
                    d="M0,74 C55,66 95,46 145,52 C195,58 235,28 285,34 C335,40 375,14 432,20"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                  />
                  <circle cx="330" cy="31" r="5" fill="#ffffff" stroke="#0891b2" strokeWidth="2.5" />
                </svg>
              </div>

              {/* Result rows */}
              <div className="mt-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-3">
                  <span className="flex items-center gap-2.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    <Icon name="flask" size={16} />
                    test_login_invalid_token
                  </span>
                  <Badge style="outline">FAILED</Badge>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-3">
                  <span className="flex items-center gap-2.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    <Icon name="flask" size={16} />
                    test_session_refresh
                  </span>
                  <Badge style="solid">PASSED</Badge>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-3">
                  <span className="flex items-center gap-2.5 font-mono text-[12px] text-[var(--text-secondary)]">
                    <Icon name="bug" size={16} />
                    bug_auth_expiry
                  </span>
                  <Badge style="blue">REPRODUCED</Badge>
                </div>
              </div>
            </div>

            {/* Bottom-left floating card */}
            <div className="glass-elevated relative z-20 mt-4 flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5 sm:absolute sm:bottom-2 sm:left-0 sm:mt-0 sm:w-auto sm:min-w-[270px]">
              <IconTile icon="bug" size="sm" />
              <div>
                <div className="font-display text-[15px] font-bold text-[var(--text-primary)]">
                  Bug reproduced
                </div>
                <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                  3 of 3 attempts · consistent
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. THE PROBLEM ──────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--bg-band-alt)" }}
      >
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <SectionHeader
            pill="THE PROBLEM"
            title="Quality slips through the cracks"
            subtitle="Three recurring gaps make bugs expensive to find, hard to reproduce and easy to repeat."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard
              icon="scan"
              index="01"
              title="Missing Test Coverage"
              description="New branches, edge cases and error paths ship without tests, so regressions go unnoticed until users find them."
              href="/features#test-gaps"
            />
            <FeatureCard
              icon="bug"
              index="02"
              title="Difficult Bug Reproduction"
              description="Production bugs are hard to recreate, wasting hours on guesswork instead of shipping the fix."
              href="/features#reproduction"
            />
            <FeatureCard
              icon="book"
              index="03"
              title="Loss of Technical Knowledge"
              description="When developers move on, the reasoning behind fixes and failures disappears with them."
              href="/features#handover"
            />
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES GRID ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24">
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <SectionHeader
            pill="FEATURES"
            title="One platform for the whole testing loop"
            subtitle="From pull request to reproducible bug report — every step is automated, reviewable and traceable."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon="pr"
              index="01"
              title="Pull Request Analysis"
              description="Read every changed file and function to understand exactly what moved in a pull request."
              href="/features#pull-requests"
            />
            <FeatureCard
              icon="scan"
              index="02"
              title="Test Gap Detection"
              description="Compare changes against existing tests and surface missing scenarios with confidence indicators."
              href="/features#test-gaps"
            />
            <FeatureCard
              icon="cpu"
              index="03"
              title="AI Test Generation"
              description="Generate Python and JavaScript test cases you can review, edit and approve."
              href="/features#ai-tests"
            />
            <FeatureCard
              icon="play"
              index="04"
              title="Automated Test Execution"
              description="Run approved tests in an isolated environment and inspect logs, outputs and stack traces."
              href="/features#execution"
            />
            <FeatureCard
              icon="bug"
              index="05"
              title="Bug Reproduction"
              description="Replay failing scenarios to confirm bugs and measure how consistently they appear."
              href="/features#reproduction"
            />
            <FeatureCard
              icon="book"
              index="06"
              title="Knowledge Handover"
              description="Export structured bug reports and handover records as PDF or Markdown."
              href="/features#handover"
            />
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS ─────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--bg-band-deep)" }}
      >
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <SectionHeader
            pill="HOW IT WORKS"
            title="From GitHub to bug report in six steps"
            subtitle="A guided workflow keeps developers in control — nothing runs until you approve it."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <StepCard
              step="01"
              icon="github"
              title="Connect GitHub"
              description="Authorize BugReplay and choose the repositories you want to protect."
            />
            <StepCard
              step="02"
              icon="pr"
              title="Select Pull Request"
              description="Pick an open pull request from your connected repository."
            />
            <StepCard
              step="03"
              icon="scan"
              title="Analyze Code Changes"
              description="AI reads the diff, the source and the existing tests to find gaps."
            />
            <StepCard
              step="04"
              icon="flask"
              title="Generate & Execute Tests"
              description="Review AI-written tests, approve them and run them in isolation."
            />
            <StepCard
              step="05"
              icon="bug"
              title="Reproduce Bugs"
              description="Failed tests are replayed to confirm and document each bug."
            />
            <StepCard
              step="06"
              icon="doc"
              title="Generate Reports"
              description="Create bug reports and handover records ready to share."
            />
          </div>
        </div>
      </section>

      {/* ── 5. BENEFITS + INTERACTIVE REVIEW PREVIEW ────────────────────── */}
      <section className="relative overflow-hidden py-24">
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-[120px]">
          <div className="lg:col-span-6">
            <LabelPill>WHY BUGREPLAY</LabelPill>
            <h2 className="mt-6 font-display text-[36px] font-bold leading-[1.15] text-[var(--text-primary)] sm:text-[46px]">
              Built for developers who ship with confidence.
            </h2>

            <div className="mt-8 space-y-6">
              {[
                {
                  title: "Catch regressions earlier",
                  desc: "Find untested behavior while the pull request is still open.",
                },
                {
                  title: "Developer-approved AI",
                  desc: "Generated tests never run until you accept them.",
                },
                {
                  title: "Reproducible bug reports",
                  desc: "Every report includes steps, inputs, conditions and logs.",
                },
                {
                  title: "Knowledge that stays",
                  desc: "Handover records keep technical context after people move on.",
                },
              ].map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#0f9488] text-white">
                    <Icon name="check" size={16} />
                  </span>
                  <div>
                    <div className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                      {b.title}
                    </div>
                    <div className="mt-1 text-[15px] text-[var(--text-secondary)]">
                      {b.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Generated Test Card */}
          <div className="lg:col-span-6">
            <div className="glass-elevated overflow-hidden rounded-[20px]">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)] opacity-20" />
                  </div>
                  <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                    test_auth_login.py
                  </span>
                </div>
                <Badge
                  style={
                    testState === "ACCEPTED"
                      ? "solid"
                      : testState === "REJECTED"
                        ? "outline"
                        : "muted"
                  }
                >
                  {testState}
                </Badge>
              </div>

              <div className="p-6">
                <pre
                  contentEditable={editing}
                  suppressContentEditableWarning
                  className={`overflow-x-auto rounded-xl p-4 font-mono text-[13px] leading-relaxed text-[var(--text-secondary)] ${
                    editing
                      ? "border border-[#22d3ee] bg-[var(--surface-code)] focus:outline-none"
                      : ""
                  }`}
                >
                  <code>
                    <span className="text-[var(--text-muted)]">
                      # AI-generated · awaiting developer approval{"\n"}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      def test_login_rejects_expired_token():{"\n"}
                    </span>
                    {"    token = make_token(expired=True)\n"}
                    {'    res = client.post("/login", json={"token": token})\n'}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {"    assert res.status_code == 401\n"}
                    </span>
                    {'    assert "expired" in res.json()["error"]'}
                  </code>
                </pre>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setTestState("ACCEPTED");
                      setEditing(false);
                    }}
                  >
                    Accept
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditing((v) => !v)}
                  >
                    {editing ? "Done Editing" : "Edit"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setTestState("REJECTED");
                      setEditing(false);
                    }}
                  >
                    Reject
                  </Button>
                  <Link
                    href="/repositories/frontend-app/pull-requests/24/analysis/review"
                    className="ml-auto font-mono text-[12px] text-[#22d3ee] hover:underline"
                  >
                    Open full review →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CTA BAND ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--bg-band-alt)" }}
      >
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <div
            className="mx-auto flex flex-col items-center rounded-[32px] border border-white/35 px-6 py-16 text-center shadow-[var(--shadow-glow-lg)] sm:px-12"
            style={{ background: "var(--card-cta)" }}
          >
            <h2 className="max-w-[760px] font-display text-[36px] font-bold leading-tight text-white sm:text-[48px]">
              Find bugs before they reach production.
            </h2>
            <p className="mt-5 max-w-[600px] text-[18px] text-white/90">
              Connect GitHub, pick a pull request and let BugReplay do the heavy
              lifting.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/signup" variant="primary" size="md" iconRight="arrow">
                Get Started
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="ghost"
                size="md"
                className="!border-white/50 !bg-white/10 !text-white hover:!bg-white/20"
              >
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
