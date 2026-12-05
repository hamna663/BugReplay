"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Primitives";
import { Icon } from "@/components/ui/Icon";
import { ROLE_PERMISSIONS } from "@/lib/mock-data";

export default function RolePermissionManagementPage() {
  const [matrix, setMatrix] = useState(ROLE_PERMISSIONS);
  const [selectedRole, setSelectedRole] = useState<
    "Administrator" | "Manager" | "Developer" | "Viewer"
  >("Manager");
  const [savedToast, setSavedToast] = useState(false);

  const toggleCell = (
    idx: number,
    key: "admin" | "manager" | "developer" | "viewer"
  ) => {
    setMatrix((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [key]: !row[key] } : row))
    );
  };

  return (
    <AppShell breadcrumb="Admin / Roles">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Roles &amp; Permissions
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Control what each role can see and do
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMatrix(ROLE_PERMISSIONS)}
          >
            Reset Changes
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setSavedToast(true);
              setTimeout(() => setSavedToast(false), 1800);
            }}
          >
            Save Changes
          </Button>
        </div>
      </div>

      {savedToast && (
        <div className="mt-5 rounded-xl border border-[#0f9488] bg-[#0f9488]/15 px-4 py-3 text-[13px] text-[var(--text-primary)]">
          Role permissions saved.
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Role Selector */}
        <div className="glass-panel rounded-[20px] p-5 lg:col-span-3 lg:self-start">
          <h2 className="font-display text-[18px] font-bold text-[var(--text-primary)]">
            Roles
          </h2>
          <div className="mt-4 space-y-2">
            {(
              [
                { name: "Administrator", icon: "shield" },
                { name: "Manager", icon: "users" },
                { name: "Developer", icon: "code" },
                { name: "Viewer", icon: "eye" },
              ] as const
            ).map((r) => {
              const active = selectedRole === r.name;
              return (
                <button
                  key={r.name}
                  type="button"
                  onClick={() => setSelectedRole(r.name)}
                  className={`flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 text-left text-[14px] font-medium transition-all ${
                    active
                      ? "btn-primary-gradient text-white"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={r.icon} size={17} />
                  <span>{r.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Permissions Matrix */}
        <div className="glass-panel overflow-x-auto rounded-2xl lg:col-span-9">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                <th className="px-5 py-3.5">PERMISSION</th>
                <th className="px-5 py-3.5 text-center">ADMINISTRATOR</th>
                <th className="px-5 py-3.5 text-center">MANAGER</th>
                <th className="px-5 py-3.5 text-center">DEVELOPER</th>
                <th className="px-5 py-3.5 text-center">VIEWER</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)] text-[14px]">
              {matrix.map((row, idx) => (
                <tr key={row.name} className="hover:bg-[var(--surface-subtle)]">
                  <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                    {row.name}
                  </td>
                  {(["admin", "manager", "developer", "viewer"] as const).map((col) => {
                    const allowed = row[col];
                    return (
                      <td key={col} className="px-5 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => toggleCell(idx, col)}
                          aria-label={`Toggle ${row.name} for ${col}`}
                          className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                            allowed
                              ? "border-white/30 bg-[#0f9488] text-white"
                              : "border-[var(--border-card)] bg-[var(--surface-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {allowed ? <Icon name="check" size={14} /> : "—"}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
