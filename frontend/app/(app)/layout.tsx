import React, { Suspense } from "react";
import { WorkspaceProvider } from "@/components/WorkspaceProvider";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <WorkspaceProvider>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center font-mono text-sm text-[var(--text-secondary)]">
            Loading workspace…
          </div>
        }
      >
        {children}
      </Suspense>
    </WorkspaceProvider>
  );
}
