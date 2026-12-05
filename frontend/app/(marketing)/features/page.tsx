import type { Metadata } from "next";
import React from "react";
import {
  AmbientBackdrop,
  ButtonLink,
  IconTile,
  SectionHeader,
} from "@/components/ui/Primitives";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Features",
};

interface FeatureBlock {
  id: string;
  pill: string;
  num: string;
  icon: IconName;
  title: string;
  description: string;
  bullets: string[];
  chipTop: string;
  chipBottom: string;
}

const FEATURES: FeatureBlock[] = [
  {
    id: "github",
    pill: "GITHUB",
    num: "01",
    icon: "github",
    title: "GitHub Integration",
    description:
      "Connect your account with GitHub authorization, then browse and select the repositories BugReplay should analyze.",
    bullets: [
      "Secure authorization flow",
      "Repository search and selection",
      "Clear connection status",
    ],
    chipTop: "OAuth connected",
    chipBottom: "12 repositories",
  },
  {
    id: "pull-requests",
    pill: "PULL REQUESTS",
    num: "02",
    icon: "pr",
    title: "Pull Request Analysis",
    description:
      "Open any pull request to see changed files, functions, and added or removed lines before analysis begins.",
    bullets: [
      "Side-by-side diff viewer",
      "Changed functions overview",
      "Analysis status per pull request",
    ],
    chipTop: "PR #24",
    chipBottom: "+148 / −32",
  },
  {
    id: "test-gaps",
    pill: "TEST GAPS",
    num: "03",
    icon: "scan",
    title: "Test Gap Detection",
    description:
      "BugReplay compares the changes with existing tests and highlights the scenarios nobody is checking yet.",
    bullets: [
      "Gaps by file and function",
      "Confidence indicators",
      "Plain-language explanations",
    ],
    chipTop: "5 gaps",
    chipBottom: "High confidence",
  },
  {
    id: "ai-tests",
    pill: "AI TESTS",
    num: "04",
    icon: "cpu",
    title: "AI Test Generation",
    description:
      "Generated test cases arrive with inputs, expected output and an explanation — ready for your review.",
    bullets: [
      "Python and JavaScript support",
      "Edit code before approving",
      "Accept or reject each test",
    ],
    chipTop: "Pending review",
    chipBottom: "3 generated",
  },
  {
    id: "execution",
    pill: "EXECUTION",
    num: "05",
    icon: "play",
    title: "Test Execution",
    description:
      "Approved tests run in a controlled, isolated environment so results are trustworthy and safe.",
    bullets: [
      "Passed, failed, error, timeout",
      "Logs and stack traces",
      "Re-run any single test",
    ],
    chipTop: "12 executed",
    chipBottom: "Isolated",
  },
  {
    id: "reproduction",
    pill: "REPRODUCTION",
    num: "06",
    icon: "bug",
    title: "Bug Reproduction",
    description:
      "Failing scenarios are replayed several times to measure how reliably a bug can be reproduced.",
    bullets: [
      "Attempt history",
      "Consistency percentage",
      "Likely cause when it fails",
    ],
    chipTop: "3 of 3",
    chipBottom: "Reproduced",
  },
  {
    id: "reports",
    pill: "REPORTS",
    num: "07",
    icon: "doc",
    title: "Bug Reports",
    description:
      "Turn findings into structured reports with steps, inputs, conditions, logs and an AI explanation.",
    bullets: [
      "Linked to analysis sessions",
      "Export to PDF or Markdown",
      "Search and filter by status",
    ],
    chipTop: "BUG-014",
    chipBottom: "Export PDF",
  },
  {
    id: "handover",
    pill: "HANDOVER",
    num: "08",
    icon: "book",
    title: "Knowledge Handover",
    description:
      "Capture what changed, what was missing and how to reproduce failures so context survives team changes.",
    bullets: [
      "Structured handover records",
      "Copy or export in one click",
      "Always linked to the pull request",
    ],
    chipTop: "Record #07",
    chipBottom: "Markdown",
  },
];

export default function FeaturesPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero + jump links */}
      <section className="relative overflow-hidden py-24">
        <AmbientBackdrop showOrbits={false} />
        <div className="relative mx-auto max-w-[1440px] px-6 text-center lg:px-[120px]">
          <SectionHeader
            pill="FEATURES"
            title="Eight capabilities, one connected workflow"
            subtitle="Each feature feeds the next — from GitHub connection to a shareable knowledge handover."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {FEATURES.map((f, idx) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className={`inline-flex h-[33px] items-center rounded-full border px-4 font-mono text-[11px] font-medium tracking-wider transition-colors ${
                  idx === 0
                    ? "border-[var(--border-strong)] bg-[var(--surface-pill)] text-[var(--text-primary)]"
                    : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {f.pill}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating 01-08 Feature Blocks */}
      {FEATURES.map((f, idx) => {
        const reversed = idx % 2 === 1;
        return (
          <section
            key={f.id}
            id={f.id}
            className="py-20"
            style={{
              background: reversed ? "var(--bg-band-alt)" : "transparent",
            }}
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-[120px]">
              <div
                className={`lg:col-span-6 ${reversed ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="flex items-center gap-4">
                  <IconTile icon={f.icon} size="lg" />
                  <span className="font-brand text-[20px] font-bold text-[var(--text-faint)]">
                    {f.num}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-[34px] font-bold leading-tight text-[var(--text-primary)] sm:text-[42px]">
                  {f.title}
                </h2>
                <p className="mt-4 max-w-[500px] text-[17px] leading-relaxed text-[var(--text-secondary)]">
                  {f.description}
                </p>
                <div className="mt-7 space-y-3.5">
                  {f.bullets.map((b) => (
                    <div key={b} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f9488] text-white">
                        <Icon name="check" size={13} />
                      </span>
                      <span className="text-[15px] text-[var(--text-primary)]">
                        {b}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`lg:col-span-6 ${reversed ? "lg:order-1" : "lg:order-2"}`}
              >
                <div className="glass-step relative mx-auto flex h-[340px] max-w-[520px] items-center justify-center overflow-hidden rounded-3xl">
                  {/* Concentric rings matching Figma Visual card */}
                  <div className="pointer-events-none absolute h-[180px] w-[180px] rounded-full border border-[var(--border-card)]" />
                  <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-[var(--border-subtle)]" />
                  <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-[var(--border-subtle)] opacity-60" />

                  <div className="absolute left-8 top-9 flex h-9 items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-canvas-solid)]/85 px-4 font-mono text-[12px] text-[var(--text-primary)]">
                    <span className="h-2 w-2 rounded-full bg-[#0f9488]" />
                    {f.chipTop}
                  </div>

                  <IconTile icon={f.icon} size="xl" className="relative z-10 shadow-[var(--shadow-glow-md)]" />

                  <div className="absolute bottom-9 right-8 flex h-9 items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-canvas-solid)]/85 px-4 font-mono text-[12px] text-[var(--text-primary)]">
                    <span className="h-2 w-2 rounded-full bg-[#0f9488]" />
                    {f.chipBottom}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <div
            className="flex flex-col items-center rounded-[32px] border border-white/35 px-6 py-16 text-center shadow-[var(--shadow-glow-lg)]"
            style={{ background: "var(--card-cta)" }}
          >
            <h2 className="font-display text-[32px] font-bold text-white sm:text-[40px]">
              See the whole workflow in action.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/dashboard" variant="primary" size="md" iconRight="arrow">
                Get Started
              </ButtonLink>
              <ButtonLink
                href="/how-it-works"
                variant="ghost"
                size="md"
                className="!border-white/50 !bg-white/10 !text-white hover:!bg-white/20"
              >
                How It Works
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
