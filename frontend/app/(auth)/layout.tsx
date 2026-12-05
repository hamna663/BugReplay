import React from "react";
import { AmbientBackdrop } from "@/components/ui/Primitives";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-12">
      <AmbientBackdrop />
      <div className="absolute right-6 top-6 z-20 sm:right-16 sm:top-8">
        <ThemeToggle />
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
