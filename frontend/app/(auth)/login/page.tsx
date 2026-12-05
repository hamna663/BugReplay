"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo, Button, InputField } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = (nextEmail: string, nextPassword: string) => {
    const next: { email?: string; password?: string } = {};
    if (!nextEmail.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_RE.test(nextEmail.trim())) {
      next.email = "Enter a valid email address (e.g. you@example.com).";
    }
    if (!nextPassword) {
      next.password = "Password is required.";
    } else if (nextPassword.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    return next;
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (submitted) setErrors(validate(val, password));
  };

  const handlePasswordChange = (val: string) => {
    setPassword(val);
    if (submitted) setErrors(validate(email, val));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const nextErrors = validate(email, password);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 350);
  };

  const handleGitHubContinue = () => {
    setGithubLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 450);
  };

  return (
    <div className="glass-elevated mx-auto w-full max-w-[440px] rounded-3xl p-8 sm:p-11">
      <div className="flex justify-center">
        <BrandLogo href="/" />
      </div>

      <h1 className="mt-7 font-display text-[32px] font-bold leading-tight text-[var(--text-primary)] sm:text-[34px]">
        Welcome Back
      </h1>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
        Sign in to your account
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <InputField
          label="Email Address"
          type="email"
          icon="mail"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => handleEmailChange(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <InputField
          label="Password"
          type={showPassword ? "text" : "password"}
          icon="lock"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => handlePasswordChange(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <Icon name="eye" size={17} />
            </button>
          }
        />

        <div className="flex items-center justify-between text-[13px]">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-[var(--border-input)] accent-[#0891b2]"
            />
            <span>Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
          >
            Forgot Password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={loading || githubLoading}
          className="flex w-full"
        >
          {loading ? "Signing in…" : "Login"}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          OR CONTINUE WITH
        </span>
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
      </div>

      <Button
        type="button"
        variant="ghost"
        size="md"
        iconLeft="github"
        disabled={loading || githubLoading}
        className="flex w-full"
        onClick={handleGitHubContinue}
      >
        {githubLoading ? "Connecting to GitHub…" : "Continue with GitHub"}
      </Button>

      <p className="mt-6 text-center text-[14px] text-[var(--text-secondary)]">
        Don’t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
