import { cn } from "@/lib/utils";
import { toneTextClasses, type Tone } from "@/components/dashboard/status-badge";

export type MiniStat = {
  label: string;
  value: string;
  tone?: Tone;
};

export function MiniStatGrid({
  stats,
  columns = 4,
}: {
  stats: MiniStat[];
  columns?: 2 | 4;
}) {
  return (
    <div
      className={cn(
        "mt-4 grid gap-2.5 border-t border-border pt-3.5",
        columns === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4",
      )}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "pr-2.5",
            index !== stats.length - 1 && "border-r border-border last:border-r-0",
          )}
        >
          <div
            className={cn(
              "text-sm font-extrabold",
              stat.tone ? toneTextClasses[stat.tone] : "text-foreground",
            )}
          >
            {stat.value}
          </div>
          <div className="text-xs text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
