import { cn } from "@/lib/utils";

export type HeatmapLevel = "smooth" | "moderate" | "heavy" | "severe";

const levelClasses: Record<HeatmapLevel, string> = {
  smooth: "bg-success/70",
  moderate: "bg-amber/70",
  heavy: "bg-warning/80",
  severe: "bg-danger",
};

const levelLabels: Record<HeatmapLevel, string> = {
  smooth: "Smooth",
  moderate: "Moderate",
  heavy: "Heavy",
  severe: "Severe",
};

export function HeatmapGrid({
  rows,
  columns,
  cells,
}: {
  rows: string[];
  columns: string[];
  /** cells[rowIndex][columnIndex] */
  cells: HeatmapLevel[][];
}) {
  return (
    <div>
      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `48px repeat(${columns.length}, 1fr)` }}
      >
        <div />
        {columns.map((col) => (
          <div key={col} className="sr-only">
            {col}
          </div>
        ))}
        {rows.map((row, rowIndex) => (
          <div key={row} className="contents">
            <div className="flex items-center text-[11px] font-semibold text-muted-foreground">
              {row}
            </div>
            {cells[rowIndex]?.map((level, colIndex) => (
              <div
                key={`${row}-${columns[colIndex]}`}
                className={cn("h-[18px] rounded-[3px]", levelClasses[level])}
                title={`${row}, ${columns[colIndex]}: ${levelLabels[level]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3.5 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
        {(Object.keys(levelLabels) as HeatmapLevel[]).map((level) => (
          <span key={level} className="flex items-center gap-1.5">
            <i className={cn("inline-block size-2.5 rounded-[2px]", levelClasses[level])} />
            {levelLabels[level]}
          </span>
        ))}
      </div>
    </div>
  );
}
