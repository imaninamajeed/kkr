"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export function LineChartCard({
  data,
  xKey,
  yKey = "value",
  color = "var(--color-accent)",
  valueSuffix = "",
  className,
  height = 190,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  yKey?: string;
  color?: string;
  valueSuffix?: string;
  className?: string;
  height?: number;
}) {
  const config: ChartConfig = {
    [yKey]: { label: yKey, color },
  };

  return (
    <ChartContainer
      config={config}
      className={cn("aspect-auto w-full", className)}
      style={{ height }}
    >
      <AreaChart data={data} margin={{ top: 16, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id={`fill-${yKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.25} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey={xKey}
          tickLine={false}
          axisLine={false}
          fontSize={11}
          tickMargin={8}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          fontSize={11}
          width={32}
          tickFormatter={(value) => `${value}${valueSuffix}`}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => `${value}${valueSuffix}`}
            />
          }
        />
        <Area
          dataKey={yKey}
          type="monotone"
          stroke={color}
          strokeWidth={2.5}
          fill={`url(#fill-${yKey})`}
        />
      </AreaChart>
    </ChartContainer>
  );
}
