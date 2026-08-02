"use client";

import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export type LineSeries = {
  key: string;
  label: string;
  color: string;
  dashed?: boolean;
};

export function MultiLineChart({
  data,
  xKey,
  series,
  className,
  height = 190,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  series: LineSeries[];
  className?: string;
  height?: number;
}) {
  const config: ChartConfig = series.reduce<ChartConfig>((acc, s) => {
    acc[s.key] = { label: s.label, color: s.color };
    return acc;
  }, {});

  return (
    <ChartContainer config={config} className={cn("aspect-auto w-full", className)} style={{ height }}>
      <LineChart data={data} margin={{ top: 16, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} fontSize={11} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        {series.map((s) => (
          <Line
            key={s.key}
            dataKey={s.key}
            stroke={s.color}
            strokeWidth={s.dashed ? 2 : 2.5}
            strokeDasharray={s.dashed ? "6 3" : undefined}
            dot={false}
          />
        ))}
      </LineChart>
    </ChartContainer>
  );
}
