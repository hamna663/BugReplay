"use client";

import React from "react";
import { useTheme } from "@/components/ThemeProvider";
import { Icon } from "@/components/ui/Icon";

/**
 * 84x40 futuristic theme toggle matching the Figma "Theme Toggle" component.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`relative inline-flex h-10 w-[84px] shrink-0 cursor-pointer items-center rounded-full border transition-all duration-300 ${className}`}
      style={{
        background: "var(--toggle-bg)",
        borderColor: "var(--toggle-border)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Glowing sliding knob */}
      <span
        className="absolute top-[3px] h-8 w-8 rounded-full border border-white/60 transition-transform duration-300"
        style={{
          background: "linear-gradient(135deg, #0891b2 0%, #2563eb 100%)",
          boxShadow: "0 0 12px rgba(34, 211, 238, 0.50)",
          transform: isDark ? "translateX(47px)" : "translateX(3px)",
        }}
      />
      <span className="relative z-10 flex w-full items-center justify-between px-[10px]">
        <span
          className={`flex h-5 w-5 items-center justify-center transition-colors ${
            !isDark ? "text-white" : "text-[var(--text-muted)]"
          }`}
        >
          <Icon name="sun" size={16} />
        </span>
        <span
          className={`flex h-5 w-5 items-center justify-center transition-colors ${
            isDark ? "text-white" : "text-[var(--text-muted)]"
          }`}
        >
          <Icon name="moon" size={15} />
        </span>
      </span>
    </button>
  );
}
