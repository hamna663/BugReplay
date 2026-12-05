import React from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";

/* ── Brand Logo ───────────────────────────────────────────────────────────── */
export function BrandLogo({
  href = "/",
  subtitle,
}: {
  href?: string;
  subtitle?: string;
}) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 group">
      <span className="icon-tile-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-[var(--shadow-glow-sm)] transition-transform group-hover:scale-105">
        <Icon name="bug" size={21} />
      </span>
      <span className="flex flex-col">
        <span className="font-brand text-[21px] font-bold leading-none tracking-tight text-[var(--text-primary)]">
          BugReplay
        </span>
        {subtitle && (
          <span className="mt-1 font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}

/* ── Accent Tones ─────────────────────────────────────────────────────────── */
export type AccentTone = "cyan" | "blue" | "teal" | "pink" | "violet" | "amber";

const TONE_STYLES: Record<
  AccentTone,
  { tile: string; bar: string; shadow: string; glow: string }
> = {
  cyan: {
    tile: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
    bar: "linear-gradient(90deg, #06b6d4 0%, #22d3ee 55%, #3b82f6 100%)",
    shadow: "0 6px 18px rgba(6, 182, 212, 0.30)",
    glow: "rgba(34, 211, 238, 0.55)",
  },
  blue: {
    tile: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
    bar: "linear-gradient(90deg, #2563eb 0%, #3b82f6 55%, #6366f1 100%)",
    shadow: "0 6px 18px rgba(37, 99, 235, 0.30)",
    glow: "rgba(96, 165, 250, 0.55)",
  },
  teal: {
    tile: "linear-gradient(135deg, #0f9488 0%, #06b6d4 100%)",
    bar: "linear-gradient(90deg, #0f9488 0%, #14b8a6 55%, #22d3ee 100%)",
    shadow: "0 6px 18px rgba(15, 148, 136, 0.30)",
    glow: "rgba(45, 212, 191, 0.55)",
  },
  pink: {
    tile: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    bar: "linear-gradient(90deg, #ec4899 0%, #f43f5e 55%, #a855f7 100%)",
    shadow: "0 6px 18px rgba(236, 72, 153, 0.30)",
    glow: "rgba(244, 114, 182, 0.55)",
  },
  violet: {
    tile: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
    bar: "linear-gradient(90deg, #7c3aed 0%, #a855f7 55%, #ec4899 100%)",
    shadow: "0 6px 18px rgba(124, 58, 237, 0.30)",
    glow: "rgba(167, 139, 250, 0.55)",
  },
  amber: {
    tile: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
    bar: "linear-gradient(90deg, #f59e0b 0%, #fb923c 55%, #ec4899 100%)",
    shadow: "0 6px 18px rgba(245, 158, 11, 0.30)",
    glow: "rgba(251, 191, 36, 0.55)",
  },
};

const TONE_CYCLE: AccentTone[] = ["cyan", "blue", "violet", "teal", "pink", "amber"];

function resolveIndexedTone(label: string, explicit?: AccentTone): AccentTone {
  if (explicit) return explicit;
  const num = Number.parseInt(label, 10);
  if (Number.isFinite(num) && num > 0) {
    return TONE_CYCLE[(num - 1) % TONE_CYCLE.length];
  }
  return "cyan";
}

/* ── Icon Tile ────────────────────────────────────────────────────────────── */
export function IconTile({
  icon,
  size = "md",
  tone = "cyan",
  className = "",
}: {
  icon: IconName;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: AccentTone;
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-10 w-10 rounded-[10px]"
      : size === "md"
        ? "h-11 w-11 rounded-[12px]"
        : size === "lg"
          ? "h-[52px] w-[52px] rounded-[14px]"
          : "h-24 w-24 rounded-[20px]";
  const iconSz = size === "sm" ? 18 : size === "md" ? 20 : size === "lg" ? 24 : 42;
  const t = TONE_STYLES[tone];

  return (
    <span
      className={`icon-tile-gradient inline-flex shrink-0 items-center justify-center ${dims} ${className}`}
      style={{ background: t.tile, boxShadow: t.shadow }}
    >
      <Icon name={icon} size={iconSz} />
    </span>
  );
}

/* ── Button ───────────────────────────────────────────────────────────────── */
type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "sm";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconRight?: IconName;
  iconLeft?: IconName;
  className?: string;
  children: React.ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  iconRight,
  iconLeft,
  className = "",
  children,
}: BaseButtonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={buttonClasses(variant, size, className)}
    >
      {iconLeft && <Icon name={iconLeft} size={size === "sm" ? 15 : 18} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 15 : 18} />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  iconRight,
  iconLeft,
  className = "",
  children,
  type = "button",
  ...props
}: BaseButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {iconLeft && <Icon name={iconLeft} size={size === "sm" ? 15 : 18} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 15 : 18} />}
    </button>
  );
}

function buttonClasses(variant: ButtonVariant, size: ButtonSize, extra: string) {
  const base =
    "inline-flex cursor-pointer items-center justify-center gap-2.5 font-medium transition-all duration-200 whitespace-nowrap select-none disabled:opacity-50 disabled:cursor-not-allowed";
  const sizing =
    size === "sm"
      ? "h-[41px] rounded-[10px] px-4 text-[14px]"
      : "h-[55px] rounded-[14px] px-7 text-[16px]";
  const style =
    variant === "primary"
      ? "btn-primary-gradient"
      : "border border-[var(--border-ghost)] bg-[var(--surface-ghost)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] hover:border-[var(--border-strong)]";
  return `${base} ${sizing} ${style} ${extra}`;
}

/* ── Badge ────────────────────────────────────────────────────────────────── */
export type BadgeStyle = "solid" | "blue" | "outline" | "muted";

export function Badge({
  style = "solid",
  children,
  className = "",
}: {
  style?: BadgeStyle;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<BadgeStyle, string> = {
    solid:
      "bg-gradient-to-r from-[#0f9488] to-[#06b6d4] text-white border-white/35 shadow-[0_2px_10px_rgba(15,148,136,0.28)]",
    blue: "bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white border-white/35 shadow-[0_2px_10px_rgba(37,99,235,0.28)]",
    outline:
      "bg-[var(--badge-outline-bg)] text-[var(--badge-outline-text)] border-[var(--badge-outline-border)]",
    muted:
      "bg-[var(--surface-pill)] text-[var(--text-secondary)] border-[var(--border-strong)]",
  };
  return (
    <span
      className={`inline-flex h-[23px] items-center rounded-full border px-[11px] font-mono text-[10px] font-medium uppercase tracking-wider whitespace-nowrap ${styles[style]} ${className}`}
    >
      {children}
    </span>
  );
}

/* ── Label Pill ───────────────────────────────────────────────────────────── */
export function LabelPill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-[34px] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-pill)] px-4 font-mono text-[12px] font-medium uppercase tracking-wider text-[var(--text-secondary)] ${className}`}
    >
      <span className="h-2 w-2 rounded-full border border-white/70 bg-[#0891b2]" />
      <span>{children}</span>
    </span>
  );
}

/* ── Section Header ───────────────────────────────────────────────────────── */
export function SectionHeader({
  pill,
  title,
  subtitle,
  className = "",
}: {
  pill: string;
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto flex max-w-[800px] flex-col items-center text-center ${className}`}
    >
      <LabelPill>{pill}</LabelPill>
      <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.15] tracking-tight text-[var(--text-primary)] sm:text-[48px] lg:text-[52px]">
        {title}
      </h2>
      <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-[var(--text-secondary)] sm:text-[18px]">
        {subtitle}
      </p>
    </div>
  );
}

/* ── Stat Card ────────────────────────────────────────────────────────────── */
export function StatCard({
  icon,
  value,
  label,
  tone = "cyan",
  className = "",
}: {
  icon: IconName;
  value: string | number;
  label: string;
  tone?: AccentTone;
  className?: string;
}) {
  const t = TONE_STYLES[tone];
  return (
    <div
      className={`glass-panel relative flex flex-col justify-between overflow-hidden rounded-2xl p-[21px] transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{ background: t.bar }}
      />
      <IconTile icon={icon} size="sm" tone={tone} />
      <div className="mt-4 font-display text-[32px] font-bold leading-tight text-[var(--text-primary)]">
        {value}
      </div>
      <div className="mt-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
        {label}
      </div>
    </div>
  );
}

/* ── Feature Card ─────────────────────────────────────────────────────────── */
export function FeatureCard({
  icon,
  index,
  title,
  description,
  href,
  linkLabel = "Learn more",
  tone,
}: {
  icon: IconName;
  index: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  tone?: AccentTone;
}) {
  const resolvedTone = resolveIndexedTone(index, tone);
  const t = TONE_STYLES[resolvedTone];
  return (
    <div className="glass-feature relative flex flex-col justify-between overflow-hidden rounded-[20px] p-8 transition-all duration-200 hover:-translate-y-1">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
        style={{ background: t.bar }}
      />
      <div>
        <div className="flex items-start justify-between">
          <IconTile icon={icon} size="lg" tone={resolvedTone} />
          <span
            className="font-brand text-[18px] font-bold"
            style={{ color: t.glow }}
          >
            {index}
          </span>
        </div>
        <h3 className="mt-6 font-display text-[22px] font-bold leading-snug text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      </div>
      {href && (
        <Link
          href={href}
          className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:text-[#22d3ee]"
        >
          <span>{linkLabel}</span>
          <Icon name="arrow" size={16} />
        </Link>
      )}
    </div>
  );
}

/* ── Step Card ────────────────────────────────────────────────────────────── */
export function StepCard({
  step,
  icon,
  title,
  description,
  tone,
}: {
  step: string;
  icon: IconName;
  title: string;
  description: string;
  tone?: AccentTone;
}) {
  const resolvedTone = resolveIndexedTone(step, tone);
  const t = TONE_STYLES[resolvedTone];
  return (
    <div className="glass-step relative flex flex-col overflow-hidden rounded-[20px] p-8 transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <span
          className="font-brand text-[52px] font-bold leading-none opacity-75"
          style={{ color: t.glow }}
        >
          {step}
        </span>
        <IconTile icon={icon} size="lg" tone={resolvedTone} />
      </div>
      <div
        className="my-5 h-[2px] w-full"
        style={{ background: t.bar }}
      />
      <h3 className="font-display text-[22px] font-bold leading-snug text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}

/* ── Input Field & Textarea ───────────────────────────────────────────────── */
export function InputField({
  label,
  icon,
  error,
  rightSlot,
  className = "",
  ...props
}: {
  label: string;
  icon?: IconName;
  error?: string;
  rightSlot?: React.ReactNode;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[13px] font-medium text-[var(--text-secondary)]">
        {label}
      </span>
      <span
        className={`relative flex h-[52px] items-center rounded-xl border bg-[var(--surface-input)] px-4 transition-colors ${
          error
            ? "border-[#ff5c8a] focus-within:border-[#ff5c8a]"
            : "border-[var(--border-input)] focus-within:border-[#22d3ee]"
        }`}
      >
        {icon && (
          <Icon
            name={icon}
            size={18}
            className={`mr-3 shrink-0 ${
              error ? "text-[#ff5c8a]" : "text-[var(--text-muted)]"
            }`}
          />
        )}
        <input
          aria-invalid={Boolean(error)}
          className="w-full bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          {...props}
        />
        {rightSlot && <span className="ml-2 shrink-0">{rightSlot}</span>}
      </span>
      {error && (
        <span className="text-[12px] font-medium text-[#ff5c8a]" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

export function TextareaField({
  label,
  className = "",
  ...props
}: {
  label: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[13px] font-medium text-[var(--text-secondary)]">
        {label}
      </span>
      <textarea
        className="min-h-[140px] w-full rounded-xl border border-[var(--border-input)] bg-[var(--surface-input)] p-4 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[#22d3ee] focus:outline-none"
        {...props}
      />
    </label>
  );
}

/* ── Filter Select Pill ───────────────────────────────────────────────────── */
export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative inline-flex items-center">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-xl border border-[var(--border-card)] bg-[var(--surface-ghost)] pl-4 pr-9 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] focus:border-[#22d3ee] focus:outline-none"
      >
        <option value="ALL" className="bg-[#0b1120] text-white">
          {label}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#0b1120] text-white">
            {opt}
          </option>
        ))}
      </select>
      <Icon
        name="chevron-down"
        size={14}
        className="pointer-events-none absolute right-3 text-[var(--text-muted)]"
      />
    </div>
  );
}

/* ── Toggle Switch ────────────────────────────────────────────────────────── */
export function ToggleSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee] disabled:cursor-not-allowed disabled:opacity-50 ${
        checked
          ? "border-white/35 bg-gradient-to-r from-[#06b6d4] via-[#2563eb] to-[#7c3aed] shadow-[0_0_16px_rgba(34,211,238,0.4)]"
          : "border-[var(--border-strong)] bg-[var(--surface-input)] hover:border-[#22d3ee]/60"
      }`}
    >
      <span
        className="pointer-events-none block h-5 w-5 rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.28)] transition-transform duration-200"
        style={{
          transform: checked ? "translateX(23px)" : "translateX(3px)",
        }}
      />
    </button>
  );
}

/* ── Progress Bar ─────────────────────────────────────────────────────────── */
export function ProgressBar({
  value,
  max = 100,
  tone = "cyan",
  className = "",
}: {
  value: number;
  max?: number;
  tone?: AccentTone;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div
      className={`h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-input)] ${className}`}
    >
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{
          width: `${pct}%`,
          background: TONE_STYLES[tone].bar,
        }}
      />
    </div>
  );
}

/* ── Ambient Futuristic Backdrop ──────────────────────────────────────────── */
export function AmbientBackdrop({
  showOrbits = true,
}: {
  showOrbits?: boolean;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="bg-grid-texture absolute inset-0 opacity-90" />
      <div
        className="absolute -left-24 -top-12 h-[540px] w-[540px] rounded-full blur-[150px]"
        style={{ background: "rgba(6, 182, 212, 0.28)" }}
      />
      <div
        className="absolute left-1/3 top-1/4 h-[460px] w-[460px] rounded-full blur-[160px]"
        style={{ background: "rgba(37, 99, 235, 0.22)" }}
      />
      <div
        className="absolute -right-24 top-20 h-[560px] w-[560px] rounded-full blur-[150px]"
        style={{ background: "rgba(236, 72, 153, 0.24)" }}
      />
      <div
        className="absolute bottom-[-80px] right-1/4 h-[440px] w-[440px] rounded-full blur-[160px]"
        style={{ background: "rgba(124, 58, 237, 0.22)" }}
      />
      <div className="bg-dot-matrix absolute left-16 top-20 h-16 w-40 opacity-75" />
      {showOrbits && (
        <div className="absolute right-[-160px] top-[-60px] h-[760px] w-[760px] opacity-65">
          <div className="absolute inset-0 rounded-full border border-[var(--orbit-pink)]" />
          <div className="absolute inset-[110px] rounded-full border border-[var(--orbit-cyan)]" />
          <div className="absolute inset-[220px] rounded-full border border-[var(--orbit-pink)]" />
        </div>
      )}
    </div>
  );
}
