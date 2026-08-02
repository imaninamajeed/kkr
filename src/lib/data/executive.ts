export const executiveZones = [
  "All Zones",
  "Northern Corridor",
  "Central Klang Valley",
  "Southern Gateway",
  "East Coast",
];

export const executiveRanges = ["Today", "Last 7 Days", "This Month"];

export const losDistribution = [
  { grade: "A", tone: "success" as const, percent: 26 },
  { grade: "B", tone: "lime" as const, percent: 24 },
  { grade: "C", tone: "amber" as const, percent: 21 },
  { grade: "D", tone: "warning" as const, percent: 16 },
  { grade: "E", tone: "danger" as const, percent: 9 },
  { grade: "F", tone: "critical" as const, percent: 4 },
];

export const vehicleDistribution = [
  { key: "c1", label: "Cars", range: "2.30-5.00 m", percent: "53.6%", value: 667201, color: "var(--color-chart-1)" },
  { key: "c2", label: "Vans / MPVs", range: "5.00-5.50 m", percent: "23.4%", value: 291887, color: "var(--color-chart-2)" },
  { key: "c3", label: "Light lorries", range: "5.50-8.00 m", percent: "12.7%", value: 158288, color: "var(--color-chart-3)" },
  { key: "c4", label: "Heavy lorries", range: ">12.5 m", percent: "5.2%", value: 64995, color: "var(--color-chart-4)" },
  { key: "c5", label: "Buses", range: "8.00-12.5 m", percent: "3.6%", value: 44790, color: "var(--color-chart-5)" },
  { key: "c6", label: "Motorcycles", range: "0.00-2.30 m", percent: "1.5%", value: 18233, color: "var(--color-critical)" },
];

export const tweetsByCategory = [
  { label: "Traffic congestion", value: "70.2k", percent: 70, tone: "accent" as const },
  { label: "Accident reports", value: "40.6k", percent: 44, tone: "danger" as const },
  { label: "Road hazards", value: "31.4k", percent: 34, tone: "warning" as const },
  { label: "Road closures", value: "24.0k", percent: 26, tone: "purple" as const },
  { label: "Public transport", value: "13.3k", percent: 14, tone: "success" as const },
  { label: "General mobility", value: "5.4k", percent: 6, tone: "cyan" as const },
];

const heatmapRows = ["12AM", "4AM", "8AM", "12PM", "4PM", "8PM"];
const heatmapCols = Array.from({ length: 12 }, (_, i) => `${i}`);
const heatmapLevels = ["smooth", "moderate", "heavy", "severe"] as const;

export const hourlyCongestionHeatmap = {
  rows: heatmapRows,
  columns: heatmapCols,
  cells: heatmapRows.map((_, r) =>
    heatmapCols.map((_, c) => {
      const v = (r * 37 + c * 17) % 100;
      return heatmapLevels[v > 78 ? 3 : v > 55 ? 2 : v > 30 ? 1 : 0];
    }),
  ),
};

export const monthlyCongestion = [
  { month: "Jan", value: 22 },
  { month: "Feb", value: 23 },
  { month: "Mar", value: 26 },
  { month: "Apr", value: 30 },
  { month: "May", value: 31 },
  { month: "Jun", value: 35 },
  { month: "Jul", value: 34 },
  { month: "Aug", value: 35 },
  { month: "Sep", value: 37 },
  { month: "Oct", value: 40 },
  { month: "Nov", value: 41 },
  { month: "Dec", value: 39 },
];

export const bottomMetrics = [
  {
    title: "Zone Congestion Level",
    time: "10:49",
    value: "24.1%",
    tone: "warning" as const,
    delta: "vs yesterday ↑ 3.4%",
    data: [46, 52, 48, 58, 36, 44, 25, 42, 38, 50],
  },
  {
    title: "Traffic Jam Count",
    time: "10:49",
    value: "186",
    tone: "danger" as const,
    delta: "vs yesterday ↑ 26",
    data: [55, 58, 56, 55, 44, 38, 20, 42, 34, 43],
  },
  {
    title: "Highest Congestion Level",
    time: "Nov 2026",
    value: "28.9%",
    tone: "danger" as const,
    data: [54, 48, 56, 40, 55, 26, 52, 49, 56, 58],
  },
  {
    title: "Lowest Congestion Level",
    time: "Jan 2026",
    value: "8.4%",
    tone: "success" as const,
    data: [48, 56, 45, 42, 56, 20, 40, 52, 46, 62],
  },
];
