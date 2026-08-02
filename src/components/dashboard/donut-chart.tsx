"use client";

import { Cell, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type DonutSlice = {
  key: string;
  label: string;
  value: number;
  color: string;
};

export function DonutChart({
  data,
  centerLabel,
  centerValue,
  centerUnit,
  className,
}: {
  data: DonutSlice[];
  centerLabel: string;
  centerValue: string;
  centerUnit?: string;
  className?: string;
}) {
  const config = data.reduce<ChartConfig>((acc, slice) => {
    acc[slice.key] = { label: slice.label, color: slice.color };
    return acc;
  }, {});

  return (
    <ChartContainer
      config={config}
      className={cn("relative mx-auto aspect-square max-h-56", className)}
    >
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          innerRadius="65%"
          outerRadius="100%"
          strokeWidth={2}
          stroke="var(--color-card)"
        >
          {data.map((slice) => (
            <Cell key={slice.key} fill={slice.color} />
          ))}
        </Pie>
      </PieChart>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs font-semibold text-muted-foreground">
          {centerLabel}
        </span>
        <span className="text-lg leading-tight font-extrabold text-foreground">
          {centerValue}
        </span>
        {centerUnit ? (
          <span className="text-xs font-semibold text-muted-foreground">
            {centerUnit}
          </span>
        ) : null}
      </div>
    </ChartContainer>
  );
}
