"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo, Button, InputField } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [pw, setPw] = useState("BugReplay2026");
  const [confirm, setConfirm] = useState("BugReplay2026");

  const rules = [
    { label: "At least 8 characters", ok: pw.length >= 8 },
    {
      label: "One uppercase letter and one number",
      ok: /[A-Z]/.test(pw) && /\d/.test(pw),
    },
    { label: "Passwords match", ok: pw.length > 0 && pw === confirm },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/login");
  };

  return (
    <div className="glass-elevated mx-auto w-full max-w-[460px] rounded-3xl p-8 sm:p-11">
      <div className="flex justify-center gap-2">
        <BrandLogo href="/" />
      </div>

      <h1 className="mt-7 font-display text-[30px] font-bold leading-tight text-[var(--text-primary)] sm:text-[32px]">
        Set a new password
      </h1>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
        Choose a strong password for your account.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <InputField
          label="New Password"
          type="password"
          icon="lock"
          placeholder="Enter new password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          required
        />
        <InputField
          label="Confirm New Password"
          type="password"
          icon="lock"
          placeholder="Repeat new password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />

        <div className="space-y-2.5 rounded-xl bg-[var(--surface-subtle)] p-4">
          {rules.map((r) => (
            <div key={r.label} className="flex items-center gap-2.5 text-[13px]">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white ${
                  r.ok ? "bg-[#0f9488]" : "bg-[var(--surface-input)] text-[var(--text-muted)]"
                }`}
              >
                <Icon name="check" size={11} />
              </span>
              <span className="text-[var(--text-secondary)]">{r.label}</span>
            </div>
          ))}
        </div>

        <Button type="submit" variant="primary" size="md" className="w-full">
          Reset Password
        </Button>
      </form>
    </div>
  );
}
