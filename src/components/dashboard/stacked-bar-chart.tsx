"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export type BarSeries = {
  key: string;
  label: string;
  color: string;
};

export function StackedBarChart({
  data,
  xKey,
  series,
  className,
  height = 190,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  series: BarSeries[];
  className?: string;
  height?: number;
}) {
  const config: ChartConfig = series.reduce<ChartConfig>((acc, s) => {
    acc[s.key] = { label: s.label, color: s.color };
    return acc;
  }, {});

  return (
    <ChartContainer config={config} className={cn("aspect-auto w-full", className)} style={{ height }}>
      <BarChart data={data} margin={{ top: 16, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} fontSize={11} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        {series.map((s, index) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            stackId="a"
            fill={s.color}
            radius={index === series.length - 1 ? [6, 6, 0, 0] : undefined}
          />
        ))}
      </BarChart>
    </ChartContainer>
  );
}
