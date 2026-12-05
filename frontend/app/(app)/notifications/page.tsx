"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Button, IconTile } from "@/components/ui/Primitives";
import { INITIAL_NOTIFICATIONS } from "@/lib/mock-data";

export default function NotificationsPage() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const [tab, setTab] = useState<"all" | "unread">("all");

  const unreadCount = items.filter((n) => n.unread).length;
  const visible = tab === "unread" ? items.filter((n) => n.unread) : items;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markOneRead = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  return (
    <AppShell breadcrumb="Notifications">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-[30px] font-bold text-[var(--text-primary)] sm:text-[34px]">
            Notifications
          </h1>
          <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
            Stay up to date with analyses, executions and reproductions
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={markAllRead}>
          Mark All as Read
        </Button>
      </div>

      {/* Tabs */}
      <div className="mt-7 flex items-center gap-7 border-b border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setTab("all")}
          className={`relative pb-3 text-[14px] font-medium transition-colors ${
            tab === "all"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          All
          {tab === "all" && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setTab("unread")}
          className={`relative pb-3 text-[14px] font-medium transition-colors ${
            tab === "unread"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          Unread ({unreadCount})
          {tab === "unread" && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0f9488]" />
          )}
        </button>
      </div>

      {/* Notification list */}
      <div className="mt-6 space-y-3.5">
        {visible.map((n) => (
          <Link
            key={n.id}
            href={n.href}
            onClick={() => markOneRead(n.id)}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-card)] p-5 transition-all hover:border-[#22d3ee]"
            style={{
              background: n.unread ? "var(--card-unread)" : "var(--card-panel)",
            }}
          >
            <div className="flex items-center gap-4">
              <IconTile icon={n.icon} size="md" />
              <div>
                <div className="font-display text-[16px] font-bold text-[var(--text-primary)]">
                  {n.title}
                </div>
                <div className="mt-1 text-[14px] text-[var(--text-secondary)]">
                  {n.description}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                {n.time}
              </span>
              {n.unread && (
                <span
                  className="h-2.5 w-2.5 rounded-full bg-[var(--text-primary)]"
                  title="Unread"
                />
              )}
            </div>
          </Link>
        ))}

        {visible.length === 0 && (
          <div className="glass-panel rounded-2xl p-10 text-center text-[15px] text-[var(--text-secondary)]">
            All notifications have been read.
          </div>
        )}
      </div>
    </AppShell>
  );
}
