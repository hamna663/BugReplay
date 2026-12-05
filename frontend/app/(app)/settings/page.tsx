"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  ButtonLink,
  IconTile,
  InputField,
  ToggleSwitch,
} from "@/components/ui/Primitives";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useTheme } from "@/components/ThemeProvider";

type SectionId =
  | "Account"
  | "Security"
  | "GitHub Integration"
  | "Notifications"
  | "Preferences"
  | "Privacy";

const SECTIONS: { id: SectionId; icon: IconName }[] = [
  { id: "Account", icon: "user" },
  { id: "Security", icon: "lock" },
  { id: "GitHub Integration", icon: "github" },
  { id: "Notifications", icon: "bell" },
  { id: "Preferences", icon: "sliders" },
  { id: "Privacy", icon: "shield" },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<SectionId>("Account");

  // Account state
  const [fullName, setFullName] = useState("Alex Morgan");
  const [username, setUsername] = useState("alexmorgan");
  const [email, setEmail] = useState("alex@example.com");
  const [accountSaved, setAccountSaved] = useState(false);

  // Security state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFactor, setTwoFactor] = useState(true);
  const [securityMsg, setSecurityMsg] = useState("");
  const [securityErr, setSecurityErr] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetErr, setResetErr] = useState("");
  const [resetSent, setResetSent] = useState(false);

  // GitHub Integration state
  const [githubConnected, setGithubConnected] = useState(true);

  // Notifications state
  const [toggles, setToggles] = useState({
    analysisCompleted: true,
    executionCompleted: true,
    reproductionResults: true,
    githubErrors: false,
    emailNotifications: true,
    inAppNotifications: true,
  });

  // Preferences state
  const [defaultLang, setDefaultLang] = useState<"JavaScript" | "Python">("JavaScript");
  const [diffMode, setDiffMode] = useState<"Side-by-side" | "Unified">("Side-by-side");
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [prefSaved, setPrefSaved] = useState(false);

  // Privacy state
  const [shareDiagnostics, setShareDiagnostics] = useState(false);
  const [retentionDays, setRetentionDays] = useState("90 days");
  const [privacyNotice, setPrivacyNotice] = useState("");

  const toggleNotification = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAccountSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAccountSaved(true);
    setTimeout(() => setAccountSaved(false), 2000);
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityErr("");
    setSecurityMsg("");
    if (!currentPassword || !newPassword || !confirmPassword) {
      setSecurityErr("Fill out all password fields.");
      return;
    }
    if (newPassword.length < 8) {
      setSecurityErr("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityErr("New passwords do not match.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSecurityMsg("Password updated successfully.");
    setTimeout(() => setSecurityMsg(""), 2500);
  };

  const handleToggleForgotPassword = () => {
    setShowForgotPassword((prev) => {
      const next = !prev;
      if (next && !resetEmail) {
        setResetEmail(email);
      }
      return next;
    });
    setResetErr("");
    setResetSent(false);
  };

  const handleSendResetLink = (e: React.FormEvent) => {
    e.preventDefault();
    setResetErr("");
    setResetSent(false);
    const trimmed = resetEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setResetErr("Please enter a valid email address.");
      return;
    }
    setResetSent(true);
  };

  return (
    <AppShell breadcrumb={`Settings / ${activeSection}`}>
      <div>
        <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
          Settings
        </h1>
        <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
          Account, security, integrations and preferences
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Settings Sidebar */}
        <aside
          aria-label="Settings sections"
          className="glass-panel rounded-[20px] p-4 lg:sticky lg:top-[104px] lg:col-span-3 lg:self-start"
        >
          <div className="mb-2 px-3 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            SETTINGS MENU
          </div>
          <nav className="flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {SECTIONS.map(({ id, icon }) => {
              const active = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSection(id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-10 shrink-0 cursor-pointer items-center gap-3 rounded-xl px-3.5 text-left text-[14px] font-medium transition-all lg:w-full ${
                    active
                      ? "btn-primary-gradient text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={icon} size={16} className="shrink-0" />
                  <span className="whitespace-nowrap">{id}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Active Panel */}
        <div className="space-y-6 lg:col-span-9">
          {activeSection === "Account" && (
            <>
              <form
                onSubmit={handleAccountSave}
                className="glass-panel rounded-[20px] p-6"
              >
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Account Settings
                </h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Update your profile name, handle, and primary contact email.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <InputField
                    label="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <InputField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                  <InputField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mt-5 flex items-center gap-3">
                  <Button type="submit" variant="primary" size="sm">
                    Save Changes
                  </Button>
                  {accountSaved && (
                    <span className="text-[13px] text-[#22d3ee]">
                      Changes saved!
                    </span>
                  )}
                </div>
              </form>

              <div className="glass-panel rounded-[20px] p-6">
                <h3 className="font-display text-[16px] font-bold text-[var(--text-primary)]">
                  Account Status
                </h3>
                <div className="mt-4 space-y-3 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)]">Role</span>
                    <Badge style="blue">DEVELOPER</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Verification
                    </span>
                    <Badge style="solid">EMAIL VERIFIED</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Member since
                    </span>
                    <span className="text-[var(--text-primary)]">
                      12 November 2026
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeSection === "Security" && (
            <>
              <div className="glass-panel rounded-[20px] p-6">
                <form onSubmit={handlePasswordUpdate}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                        Change Password
                      </h2>
                      <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                        Use a strong password of at least 8 characters.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleForgotPassword}
                      aria-expanded={showForgotPassword}
                      className="cursor-pointer font-medium text-[13px] text-[#22d3ee] transition-colors hover:text-[#60a5fa] hover:underline"
                    >
                      {showForgotPassword
                        ? "Hide password reset"
                        : "Forgot current password?"}
                    </button>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <InputField
                      label="Current Password"
                      type="password"
                      icon="lock"
                      placeholder="Current password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <InputField
                      label="New Password"
                      type="password"
                      icon="lock"
                      placeholder="New password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <InputField
                      label="Confirm Password"
                      type="password"
                      icon="lock"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  {securityErr && (
                    <p className="mt-3 text-[13px] font-medium text-[#ff5c8a]">
                      {securityErr}
                    </p>
                  )}
                  {securityMsg && (
                    <p className="mt-3 text-[13px] font-medium text-[#22d3ee]">
                      {securityMsg}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <Button type="submit" variant="primary" size="sm">
                      Update Password
                    </Button>
                    <Link
                      href="/forgot-password"
                      className="text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[#22d3ee]"
                    >
                      Reset via forgot password page →
                    </Link>
                  </div>
                </form>

                {showForgotPassword && (
                  <form
                    onSubmit={handleSendResetLink}
                    className="mt-6 rounded-2xl border border-[#22d3ee]/35 bg-[var(--surface-subtle)] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[15px] font-bold text-[var(--text-primary)]">
                          Reset Password via Email
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                          Can&apos;t remember your current password? Send a reset
                          link to your email address.
                        </p>
                      </div>
                      <Link
                        href="/forgot-password"
                        className="font-mono text-[11px] uppercase tracking-wider text-[#22d3ee] hover:underline"
                      >
                        Full Reset Page
                      </Link>
                    </div>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                      <div className="flex-1">
                        <InputField
                          label="Recovery Email Address"
                          type="email"
                          icon="mail"
                          placeholder="you@example.com"
                          value={resetEmail}
                          error={resetErr}
                          onChange={(e) => {
                            setResetEmail(e.target.value);
                            setResetErr("");
                            setResetSent(false);
                          }}
                        />
                      </div>
                      <Button type="submit" variant="primary" size="sm">
                        Send Reset Link
                      </Button>
                    </div>
                    {resetSent && (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
                        <span>
                          Reset link sent to{" "}
                          <strong className="font-mono">{resetEmail}</strong>.
                        </span>
                        <Link
                          href="/reset-password"
                          className="font-medium text-[#22d3ee] underline hover:text-[#60a5fa]"
                        >
                          Continue to Reset Password →
                        </Link>
                      </div>
                    )}
                  </form>
                )}
              </div>

              <div className="glass-panel rounded-[20px] p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-[var(--text-primary)]">
                      Two-Factor Authentication
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                      Require a 6-digit verification code on new sign-ins.
                    </p>
                  </div>
                  <ToggleSwitch
                    checked={twoFactor}
                    onChange={setTwoFactor}
                    ariaLabel="Two-factor authentication"
                  />
                </div>
              </div>
            </>
          )}

          {activeSection === "GitHub Integration" && (
            <div className="glass-panel rounded-[20px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <IconTile icon="github" size="md" tone="violet" />
                  <div>
                    <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                      GitHub Integration
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                      {githubConnected
                        ? `Connected as @${username} with read repository permissions.`
                        : "GitHub authorization is currently disconnected."}
                    </p>
                  </div>
                </div>
                <Badge style={githubConnected ? "solid" : "outline"}>
                  {githubConnected ? "CONNECTED" : "DISCONNECTED"}
                </Badge>
              </div>

              <div className="mt-6 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">Scopes</span>
                  <span className="font-mono text-[var(--text-primary)]">
                    repo:read, pull_requests:read
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">
                    Connected repositories
                  </span>
                  <span className="font-mono text-[var(--text-primary)]">
                    6 repositories
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href="/repositories/connect"
                  variant="primary"
                  size="sm"
                  iconRight="arrow"
                >
                  Connect Repository
                </ButtonLink>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setGithubConnected((v) => !v)}
                >
                  {githubConnected ? "Disconnect GitHub" : "Reconnect GitHub"}
                </Button>
              </div>
            </div>
          )}

          {activeSection === "Notifications" && (
            <div className="glass-panel rounded-[20px] p-6">
              <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                Notifications
              </h2>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                Choose which analysis and execution events trigger alerts.
              </p>
              <div className="mt-5 space-y-4">
                {(
                  [
                    ["analysisCompleted", "Analysis completed"],
                    ["executionCompleted", "Test execution completed"],
                    ["reproductionResults", "Bug reproduction results"],
                    ["githubErrors", "GitHub errors"],
                    ["emailNotifications", "Email notifications"],
                    ["inAppNotifications", "In-app notifications"],
                  ] as const
                ).map(([key, label]) => {
                  const on = toggles[key];
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between text-[14px]"
                    >
                      <span className="text-[var(--text-primary)]">{label}</span>
                      <ToggleSwitch
                        checked={on}
                        onChange={() => toggleNotification(key)}
                        ariaLabel={label}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === "Preferences" && (
            <div className="glass-panel space-y-6 rounded-[20px] p-6">
              <div>
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Appearance &amp; Workspace Preferences
                </h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Switch between Dark and Light themes and set default analysis
                  options.
                </p>
              </div>

              <div>
                <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Theme Mode
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  <Button
                    variant={theme === "dark" ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setTheme("dark")}
                  >
                    Dark Mode
                  </Button>
                  <Button
                    variant={theme === "light" ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setTheme("light")}
                  >
                    Light Mode
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Default Test Language
                  </div>
                  <div className="mt-2.5 flex gap-2.5">
                    {(["JavaScript", "Python"] as const).map((lang) => (
                      <Button
                        key={lang}
                        variant={defaultLang === lang ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => setDefaultLang(lang)}
                      >
                        {lang}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                    Diff Viewer Layout
                  </div>
                  <div className="mt-2.5 flex gap-2.5">
                    {(["Side-by-side", "Unified"] as const).map((mode) => (
                      <Button
                        key={mode}
                        variant={diffMode === mode ? "primary" : "ghost"}
                        size="sm"
                        onClick={() => setDiffMode(mode)}
                      >
                        {mode}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-[14px]">
                <span className="text-[var(--text-primary)]">
                  Require developer approval before executing generated tests
                </span>
                <ToggleSwitch
                  checked={autoAnalyze}
                  onChange={setAutoAnalyze}
                  ariaLabel="Require developer approval before test execution"
                />
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setPrefSaved(true);
                    setTimeout(() => setPrefSaved(false), 1800);
                  }}
                >
                  Save Preferences
                </Button>
                {prefSaved && (
                  <span className="text-[13px] text-[#22d3ee]">
                    Preferences saved!
                  </span>
                )}
              </div>
            </div>
          )}

          {activeSection === "Privacy" && (
            <div className="glass-panel space-y-6 rounded-[20px] p-6">
              <div>
                <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
                  Privacy &amp; Data Controls
                </h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Control retention windows, telemetry, and repository access
                  data.
                </p>
              </div>

              <div className="flex items-center justify-between text-[14px]">
                <div>
                  <div className="font-medium text-[var(--text-primary)]">
                    Anonymous usage diagnostics
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                    Share performance metrics without sending source code.
                  </div>
                </div>
                <ToggleSwitch
                  checked={shareDiagnostics}
                  onChange={setShareDiagnostics}
                  ariaLabel="Anonymous usage diagnostics"
                />
              </div>

              <div>
                <div className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Analysis History Retention
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {["30 days", "90 days", "1 year"].map((d) => (
                    <Button
                      key={d}
                      variant={retentionDays === d ? "primary" : "ghost"}
                      size="sm"
                      onClick={() => setRetentionDays(d)}
                    >
                      {d}
                    </Button>
                  ))}
                </div>
              </div>

              {privacyNotice && (
                <div className="rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
                  {privacyNotice}
                </div>
              )}

              <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setPrivacyNotice(
                      "Your account data export is being prepared."
                    )
                  }
                >
                  Export Account Data
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setPrivacyNotice(
                      "Stored repository tokens cleared from cache."
                    )
                  }
                >
                  Clear Token Cache
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
