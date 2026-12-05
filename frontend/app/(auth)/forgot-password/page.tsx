"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo, Button, InputField } from "@/components/ui/Primitives";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="glass-elevated mx-auto w-full max-w-[460px] rounded-3xl p-8 sm:p-11">
      <div className="flex justify-center">
        <BrandLogo href="/" />
      </div>

      <h1 className="mt-7 font-display text-[30px] font-bold leading-tight text-[var(--text-primary)] sm:text-[32px]">
        Forgot your password?
      </h1>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
        Enter your email and we’ll send you a reset link.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <InputField
          label="Email Address"
          type="email"
          icon="mail"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {sent && (
          <div className="rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
            Reset link sent!{" "}
            <Link href="/reset-password" className="underline">
              Continue to Reset Password →
            </Link>
          </div>
        )}

        <Button type="submit" variant="primary" size="md" className="w-full">
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center text-[14px]">
        <Link
          href="/login"
          className="font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
        >
          ← Back to Login
        </Link>
      </p>
    </div>
  );
}
