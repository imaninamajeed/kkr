import { cn } from "@/lib/utils";
import { toneBarClasses, toneTextClasses, type Tone } from "@/components/dashboard/status-badge";

export function MeterRow({
  label,
  value,
  tone = "accent",
  valueLabel,
  labelClassName,
}: {
  label: string;
  value: number;
  tone?: Tone;
  valueLabel?: string;
  labelClassName?: string;
}) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5 text-sm">
      <span className={cn("shrink-0 font-bold", labelClassName ?? toneTextClasses[tone])}>
        {label}
      </span>
      <div
        className="h-1.5 min-w-0 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <span
          className={cn("block h-full rounded-full", toneBarClasses[tone])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      <b className="shrink-0 text-right font-bold">
        {valueLabel ?? `${value}%`}
      </b>
    </div>
  );
}
