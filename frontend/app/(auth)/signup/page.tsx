"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo, Button, InputField } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_RE = /^[a-zA-Z0-9_-]{3,24}$/;

interface SignupErrors {
  fullName?: string;
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  agree?: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});

  const validate = (fields: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    agree: boolean;
  }): SignupErrors => {
    const next: SignupErrors = {};
    if (!fields.fullName.trim()) {
      next.fullName = "Full name is required.";
    } else if (fields.fullName.trim().length < 2) {
      next.fullName = "Enter at least 2 characters.";
    }

    if (!fields.username.trim()) {
      next.username = "Username is required.";
    } else if (!USERNAME_RE.test(fields.username.trim())) {
      next.username = "3–24 characters using letters, numbers, _ or -.";
    }

    if (!fields.email.trim()) {
      next.email = "Email address is required.";
    } else if (!EMAIL_RE.test(fields.email.trim())) {
      next.email = "Enter a valid email address.";
    }

    if (!fields.password) {
      next.password = "Password is required.";
    } else if (fields.password.length < 8) {
      next.password = "Must be at least 8 characters.";
    } else if (!/[A-Z]/.test(fields.password) || !/\d/.test(fields.password)) {
      next.password = "Include at least one uppercase letter and one number.";
    }

    if (!fields.confirmPassword) {
      next.confirmPassword = "Confirm your password.";
    } else if (fields.confirmPassword !== fields.password) {
      next.confirmPassword = "Passwords do not match.";
    }

    if (!fields.agree) {
      next.agree = "You must agree to the Terms and Conditions.";
    }

    return next;
  };

  const updateField = <K extends keyof SignupErrors>(
    setter: (v: string) => void,
    key: K,
    value: string
  ) => {
    setter(value);
    if (submitted) {
      const snapshot = {
        fullName,
        username,
        email,
        password,
        confirmPassword,
        agree,
        [key]: value,
      };
      setErrors(validate(snapshot));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const nextErrors = validate({
      fullName,
      username,
      email,
      password,
      confirmPassword,
      agree,
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      router.push("/verify-email");
    }, 350);
  };

  const handleGitHubContinue = () => {
    setGithubLoading(true);
    setTimeout(() => {
      router.push("/repositories/connect");
    }, 450);
  };

  const passwordRules = [
    { label: "8+ chars", ok: password.length >= 8 },
    { label: "1 uppercase", ok: /[A-Z]/.test(password) },
    { label: "1 number", ok: /\d/.test(password) },
  ];

  return (
    <div className="glass-elevated relative mx-auto w-full max-w-[640px] rounded-3xl p-8 sm:p-11">
      <div className="flex justify-center gap-2">
        <BrandLogo href="/" />
      </div>

      <h1 className="mt-7 font-display text-[32px] font-bold leading-tight text-[var(--text-primary)] sm:text-[34px]">
        Create your account
      </h1>
      <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
        Start finding bugs before they reach production
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Full Name"
            icon="user"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => updateField(setFullName, "fullName", e.target.value)}
            error={errors.fullName}
            autoComplete="name"
          />
          <InputField
            label="Username"
            icon="user"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => updateField(setUsername, "username", e.target.value)}
            error={errors.username}
            autoComplete="username"
          />
        </div>

        <InputField
          label="Email Address"
          type="email"
          icon="mail"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => updateField(setEmail, "email", e.target.value)}
          error={errors.email}
          autoComplete="email"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField
            label="Password"
            type={showPassword ? "text" : "password"}
            icon="lock"
            placeholder="Create a password"
            value={password}
            onChange={(e) => updateField(setPassword, "password", e.target.value)}
            error={errors.password}
            autoComplete="new-password"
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
          <InputField
            label="Confirm Password"
            type={showConfirm ? "text" : "password"}
            icon="lock"
            placeholder="Repeat password"
            value={confirmPassword}
            onChange={(e) =>
              updateField(setConfirmPassword, "confirmPassword", e.target.value)
            }
            error={errors.confirmPassword}
            autoComplete="new-password"
            rightSlot={
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                className="cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Icon name="eye" size={17} />
              </button>
            }
          />
        </div>

        {/* Live password strength hints */}
        {password.length > 0 && (
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            {passwordRules.map((r) => (
              <span
                key={r.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 ${
                  r.ok
                    ? "border-[#0f9488]/60 bg-[#0f9488]/15 text-[#22d3ee]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                <Icon name="check" size={11} />
                {r.label}
              </span>
            ))}
          </div>
        )}

        <div>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => {
                const checked = e.target.checked;
                setAgree(checked);
                if (submitted) {
                  setErrors(
                    validate({
                      fullName,
                      username,
                      email,
                      password,
                      confirmPassword,
                      agree: checked,
                    })
                  );
                }
              }}
              className="h-4 w-4 rounded border-[var(--border-input)] accent-[#0891b2]"
            />
            <span>I agree to the Terms and Conditions</span>
          </label>
          {errors.agree && (
            <p className="mt-1.5 text-[12px] font-medium text-[#ff5c8a]" role="alert">
              {errors.agree}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={loading || githubLoading}
          className="flex w-full"
        >
          {loading ? "Creating Account…" : "Create Account"}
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-[var(--text-primary)] hover:text-[#22d3ee]"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
