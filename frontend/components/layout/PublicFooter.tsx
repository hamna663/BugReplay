import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/Primitives";

export function PublicFooter() {
  return (
    <footer
      className="border-t backdrop-blur-xl"
      style={{
        background: "var(--surface-footer)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[120px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo href="/" />
            <p className="mt-5 max-w-[340px] text-[14px] leading-relaxed text-[var(--text-secondary)]">
              AI-powered pull request analysis, test generation, bug
              reproduction and knowledge handover for Python and JavaScript
              teams.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              PRODUCT
            </h4>
            <ul className="mt-4 space-y-3 text-[14px] text-[var(--text-secondary)]">
              <li>
                <Link href="/features" className="hover:text-[var(--text-primary)]">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[var(--text-primary)]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--text-primary)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--text-primary)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              PLATFORM
            </h4>
            <ul className="mt-4 space-y-3 text-[14px] text-[var(--text-secondary)]">
              <li>
                <Link href="/repositories/connect" className="hover:text-[var(--text-primary)]">
                  GitHub integration
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[var(--text-primary)]">
                  Pull request analysis
                </Link>
              </li>
              <li>
                <Link href="/bug-reports" className="hover:text-[var(--text-primary)]">
                  Bug reproduction
                </Link>
              </li>
              <li>
                <Link href="/handover" className="hover:text-[var(--text-primary)]">
                  Knowledge handover
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              CONTACT
            </h4>
            <ul className="mt-4 space-y-3 text-[14px] text-[var(--text-secondary)]">
              <li>
                <a
                  href="mailto:support@bugreplay.dev"
                  className="hover:text-[var(--text-primary)]"
                >
                  support@bugreplay.dev
                </a>
              </li>
              <li>
                <Link href="/contact#faq" className="hover:text-[var(--text-primary)]">
                  Support &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--text-primary)]">
                  Send a message
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-[var(--border-subtle)]" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[13px] text-[var(--text-muted)]">
            © 2026 BugReplay. All rights reserved.
          </p>
          <p className="font-mono text-[12px] tracking-wider text-[var(--text-muted)]">
            PYTHON · JAVASCRIPT · GITHUB
          </p>
        </div>
      </div>
    </footer>
  );
}
