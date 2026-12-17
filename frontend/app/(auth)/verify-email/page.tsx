"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo, Button } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [digits, setDigits] = useState(["4", "8", "1", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(272); // 04:32
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const handleChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="glass-elevated mx-auto w-full max-w-[460px] rounded-3xl p-8 text-center sm:p-11">
      <div className="flex justify-center gap-2">
        <BrandLogo href="/" />
      </div>

      <div className="mt-7 flex justify-center">
        <div className="icon-tile-gradient flex h-16 w-16 items-center justify-center rounded-[20px]">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.85"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>
      </div>

      <h1 className="mt-5 font-display text-[30px] font-bold leading-tight text-[var(--text-primary)] sm:text-[32px]">
        Verify Your Email
      </h1>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
        We sent a six-digit code to a***@example.com
      </p>

      <form onSubmit={handleVerify} className="mt-7">
        <div className="flex justify-center gap-2.5">
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputsRef.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              aria-label={`Digit ${idx + 1}`}
              value={d}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="h-[60px] w-[50px] rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] text-center font-brand text-[24px] font-bold text-[var(--text-primary)] transition-colors focus:border-[#22d3ee] focus:outline-none"
            />
          ))}
        </div>

        <p className="mt-5 font-mono text-[13px] text-[var(--text-secondary)]">
          Code expires in {mm}:{ss}
        </p>

        <div className="mt-6 space-y-3">
          <Button type="submit" variant="primary" size="md" className="w-full">
            Verify Account
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="md"
            className="w-full"
            onClick={() => setSecondsLeft(272)}
          >
            Resend Code
          </Button>
        </div>
      </form>

      <p className="mt-5 text-[14px] text-[var(--text-secondary)]">
        <Link href="/signup" className="hover:text-[var(--text-primary)]">
          Wrong address? Change email
        </Link>
      </p>
    </div>
  );
}
