import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { StatusBadge, toneTextClasses, type Tone } from "@/components/dashboard/status-badge";

export function KpiCard({
  title,
  info,
  value,
  unit,
  tone = "neutral",
  status,
  delta,
  className,
  children,
}: {
  title: string;
  info?: string;
  value: string;
  unit?: string;
  tone?: Tone;
  status?: string;
  delta?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card className={cn("gap-0 p-4", className)}>
      <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
        {title}
        {info ? (
          <Tooltip>
            <TooltipTrigger
              aria-label={`About ${title}`}
              className="flex size-4 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground"
            >
              i
            </TooltipTrigger>
            <TooltipContent>{info}</TooltipContent>
          </Tooltip>
        ) : null}
      </div>

      <div
        className={cn(
          "mt-2 text-[2.375rem] leading-none font-extrabold tracking-tight",
          toneTextClasses[tone],
        )}
      >
        {value}
        {unit ? (
          <span className="ml-1 text-base font-semibold text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>

      {status || delta ? (
        <div className="mt-2.5 flex items-center gap-2.5 text-[13px] text-muted-foreground">
          {status ? <StatusBadge tone={tone}>{status}</StatusBadge> : null}
          {delta ? <span>{delta}</span> : null}
        </div>
      ) : null}

      {children}
    </Card>
  );
}
