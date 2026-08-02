import { cn } from "@/lib/utils";

export type Tone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "critical"
  | "purple"
  | "cyan"
  | "lime"
  | "amber";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-muted text-foreground",
  accent: "bg-accent/15 text-accent dark:text-accent",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-danger/15 text-danger",
  critical: "bg-critical/15 text-critical",
  purple: "bg-purple/15 text-purple",
  cyan: "bg-cyan/15 text-cyan",
  lime: "bg-lime/15 text-lime",
  amber: "bg-amber/15 text-amber",
};

export const toneTextClasses: Record<Tone, string> = {
  neutral: "text-foreground",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  critical: "text-critical",
  purple: "text-purple",
  cyan: "text-cyan",
  lime: "text-lime",
  amber: "text-amber",
};

export const toneBarClasses: Record<Tone, string> = {
  neutral: "bg-muted-foreground",
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  critical: "bg-critical",
  purple: "bg-purple",
  cyan: "bg-cyan",
  lime: "bg-lime",
  amber: "bg-amber",
};

export function StatusBadge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
