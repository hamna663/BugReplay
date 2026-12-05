import type { Metadata } from "next";
import React from "react";
import {
  AmbientBackdrop,
  ButtonLink,
  FeatureCard,
  IconTile,
  LabelPill,
  SectionHeader,
} from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden py-24">
        <AmbientBackdrop showOrbits={false} />
        <div className="relative mx-auto flex max-w-[960px] flex-col items-center px-6 text-center">
          <LabelPill>ABOUT BUGREPLAY</LabelPill>
          <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.1] text-[var(--text-primary)] sm:text-[64px]">
            Testing intelligence for every pull request.
          </h1>
          <p className="mt-6 max-w-[720px] text-[18px] leading-relaxed text-[var(--text-secondary)] sm:text-[19px]">
            BugReplay is an AI-powered platform that helps developers find
            missing tests, generate them, reproduce bugs and keep the knowledge
            behind every fix.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/dashboard" variant="primary" size="md" iconRight="arrow">
              Get Started
            </ButtonLink>
            <ButtonLink href="/features" variant="ghost" size="md">
              View Features
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* What it does */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--bg-band-alt)" }}
      >
        <div className="bg-grid-texture pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <SectionHeader
            pill="WHAT IT DOES"
            title="Purpose, problems and AI assistance"
            subtitle="Everything BugReplay does is designed to keep developers in control of quality."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <FeatureCard
              icon="target"
              index="01"
              title="Project Purpose"
              description="Give every developer an automated testing partner that understands pull requests and the code around them."
            />
            <FeatureCard
              icon="shield"
              index="02"
              title="Problems It Solves"
              description="Missing test coverage, bugs that cannot be reproduced and technical knowledge that disappears over time."
            />
            <FeatureCard
              icon="cpu"
              index="03"
              title="How AI Assists"
              description="AI reads code changes, proposes missing tests and explains failures — developers review and approve everything."
            />
          </div>
        </div>
      </section>

      {/* Supported Languages & GitHub */}
      <section className="relative overflow-hidden py-24">
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-[120px]">
          <div className="lg:col-span-6">
            <LabelPill>SUPPORTED LANGUAGES</LabelPill>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-tight text-[var(--text-primary)] sm:text-[44px]">
              Python and JavaScript, ready today.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="glass-feature rounded-[20px] p-7">
                <div className="icon-tile-gradient flex h-14 w-14 items-center justify-center rounded-2xl font-brand text-[20px] font-bold">
                  Py
                </div>
                <h3 className="mt-5 font-display text-[22px] font-bold text-[var(--text-primary)]">
                  Python
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  pytest-style test generation and execution.
                </p>
              </div>
              <div className="glass-feature rounded-[20px] p-7">
                <div className="icon-tile-gradient flex h-14 w-14 items-center justify-center rounded-2xl font-brand text-[20px] font-bold">
                  JS
                </div>
                <h3 className="mt-5 font-display text-[22px] font-bold text-[var(--text-primary)]">
                  JavaScript
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  Unit and integration tests for modern codebases.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-feature rounded-3xl p-8 sm:p-9">
              <div className="flex items-center gap-4">
                <IconTile icon="github" size="lg" />
                <h3 className="font-display text-[24px] font-bold text-[var(--text-primary)]">
                  GitHub integration
                </h3>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Connect with GitHub authorization, choose repositories and pull
                requests, and let BugReplay fetch the source, tests and diffs it
                needs. Credentials are never displayed in the interface.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  "Authorize once, revoke any time",
                  "Select repositories and pull requests",
                  "Fetch changed files and existing tests",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f9488] text-white">
                      <Icon name="check" size={13} />
                    </span>
                    <span className="text-[15px] text-[var(--text-primary)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objective CTA */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--bg-band-alt)" }}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <div
            className="flex flex-col items-center rounded-[32px] border border-white/35 px-6 py-16 text-center shadow-[var(--shadow-glow-lg)]"
            style={{ background: "var(--card-cta)" }}
          >
            <LabelPill className="!border-white/40 !bg-white/15 !text-white">
              PROJECT OBJECTIVE
            </LabelPill>
            <h2 className="mt-6 max-w-[760px] font-display text-[32px] font-bold leading-tight text-white sm:text-[40px]">
              Make software quality visible, reproducible and shareable.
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
