import type { Metadata } from "next";
import React from "react";
import {
  AmbientBackdrop,
  ButtonLink,
  SectionHeader,
  StepCard,
} from "@/components/ui/Primitives";
import type { IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "How It Works",
};

const STEPS: { num: string; icon: IconName; title: string; desc: string }[] = [
  {
    num: "01",
    icon: "github",
    title: "GitHub Connection",
    desc: "Authorize BugReplay with GitHub so it can read your repositories.",
  },
  {
    num: "02",
    icon: "folder",
    title: "Repository Selection",
    desc: "Choose the repository you want to analyze and confirm the connection.",
  },
  {
    num: "03",
    icon: "pr",
    title: "Pull Request Selection",
    desc: "Pick an open pull request and review its changes before starting.",
  },
  {
    num: "04",
    icon: "cpu",
    title: "AI Analysis",
    desc: "The AI reads the diff and existing tests to identify test gaps.",
  },
  {
    num: "05",
    icon: "flask",
    title: "Test Review",
    desc: "Review, edit, accept or reject every generated test case.",
  },
  {
    num: "06",
    icon: "play",
    title: "Test Execution",
    desc: "Approved tests run in an isolated environment with full logs.",
  },
  {
    num: "07",
    icon: "bug",
    title: "Bug Reproduction",
    desc: "Failing tests are replayed to confirm and measure each bug.",
  },
  {
    num: "08",
    icon: "doc",
    title: "Report Generation",
    desc: "Generate bug reports and handover records, then export them.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <AmbientBackdrop showOrbits={false} />
        <div className="relative mx-auto max-w-[1440px] px-6 text-center lg:px-[120px]">
          <SectionHeader
            pill="HOW IT WORKS"
            title="A guided path from connection to report"
            subtitle="Eight clear stages. You approve the tests, BugReplay does the heavy lifting."
          />
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/features" variant="ghost" size="md">
              Explore Features
            </ButtonLink>
            <ButtonLink href="/dashboard" variant="primary" size="md" iconRight="arrow">
              Get Started
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 8-step vertical alternating Timeline matching Figma 04 */}
      <section className="relative pb-24 pt-6">
        <div className="relative mx-auto max-w-[1200px] px-6">
          {/* Center vertical timeline line on desktop */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-[2px] -translate-x-1/2 lg:block"
            style={{
              background:
                "linear-gradient(180deg, #0891b2 0%, rgba(255,255,255,0.45) 50%, #0891b2 100%)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-10">
            {STEPS.map((s, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={s.num}
                  className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-5 ${
                      isLeft ? "lg:order-1" : "lg:order-3"
                    }`}
                  >
                    <StepCard
                      step={s.num}
                      icon={s.icon}
                      title={s.title}
                      description={s.desc}
                    />
                  </div>

                  <div className="hidden justify-center lg:order-2 lg:col-span-2 lg:flex">
                    <span className="icon-tile-gradient flex h-16 w-16 items-center justify-center rounded-full font-brand text-[18px] font-bold shadow-[var(--shadow-glow-sm)]">
                      {s.num}
                    </span>
                  </div>

                  <div
                    className={`hidden lg:col-span-5 lg:block ${
                      isLeft ? "lg:order-3" : "lg:order-1"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <div
            className="flex flex-col items-center rounded-[32px] border border-white/35 px-6 py-16 text-center shadow-[var(--shadow-glow-lg)]"
            style={{ background: "var(--card-cta)" }}
          >
            <h2 className="max-w-[760px] font-display text-[32px] font-bold text-white sm:text-[40px]">
              Ready to analyze your first pull request?
            </h2>
            <div className="mt-8">
              <ButtonLink href="/signup" variant="primary" size="md" iconRight="arrow">
                Get Started
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
