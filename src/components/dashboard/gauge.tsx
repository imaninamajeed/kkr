import { cn } from "@/lib/utils";

export function Gauge({
  label,
  valueLabel,
  percent,
  className,
}: {
  label: string;
  valueLabel: string;
  /** 0-100, position of the needle across the arc */
  percent: number;
  className?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  const angle = -90 + (clamped / 100) * 180;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <b className="text-xs font-bold text-foreground">{label}</b>
      <svg viewBox="0 0 120 66" className="w-28" aria-hidden>
        <path
          d="M 8 60 A 52 52 0 0 1 112 60"
          fill="none"
          stroke="var(--color-muted)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M 8 60 A 52 52 0 0 1 112 60"
          fill="none"
          stroke="var(--color-warning)"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={`${(clamped / 100) * 163.4} 163.4`}
        />
        <g transform={`rotate(${angle} 60 60)`}>
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="16"
            stroke="var(--color-foreground)"
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
        <circle cx="60" cy="60" r="4.5" fill="var(--color-foreground)" />
      </svg>
      <div className="-mt-3 text-lg font-extrabold text-foreground">
        {valueLabel}
      </div>
    </div>
  );
}
