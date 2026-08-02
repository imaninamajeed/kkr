"use client";

import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export function BarChartCard({
  data,
  xKey,
  yKey = "value",
  colorKey,
  color = "var(--color-accent)",
  valueSuffix = "",
  className,
  height = 190,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  yKey?: string;
  colorKey?: string;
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
      <BarChart data={data} margin={{ top: 16, right: 4, left: -20, bottom: 0 }}>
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
        <Bar dataKey={yKey} fill={color} radius={[6, 6, 2, 2]} maxBarSize={36}>
          {colorKey
            ? data.map((entry, index) => (
                <Cell key={`bar-${index}`} fill={entry[colorKey] as string} />
              ))
            : null}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
