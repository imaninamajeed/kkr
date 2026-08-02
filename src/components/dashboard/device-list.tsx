"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { toneBarClasses, type Tone } from "@/components/dashboard/status-badge";

export type DeviceRow = {
  id: string;
  tone: Tone;
  title: string;
  subtitle: string;
};

export function DeviceList({
  rows,
  selectedId,
  onSelect,
  icon,
}: {
  rows: DeviceRow[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  icon?: ReactNode;
}) {
  return (
    <div className="flex max-h-80 flex-col gap-1 overflow-y-auto pr-1" tabIndex={0}>
      {rows.map((row) => (
        <button
          key={row.id}
          type="button"
          onClick={() => onSelect?.(row.id)}
          aria-pressed={row.id === selectedId}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-md border border-transparent px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted",
            row.id === selectedId && "border-border bg-muted",
          )}
        >
          <span
            className={cn("size-2 shrink-0 rounded-full", toneBarClasses[row.tone])}
            aria-hidden
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold text-foreground">
              {row.title}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              {row.subtitle}
            </span>
          </span>
          {icon}
        </button>
      ))}
    </div>
  );
}
