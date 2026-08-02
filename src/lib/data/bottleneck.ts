export const bottleneckCenter = { lat: 3.148, lng: 101.693 };

export const bottleneckPins = [
  { id: "vc-over", position: { lat: 3.157, lng: 101.7113 }, label: "!", tone: "danger" as const, tooltip: "V/C > 1.0" },
  { id: "los-e", position: { lat: 3.14, lng: 101.685 }, label: "E", tone: "warning" as const, tooltip: "LOS E" },
  { id: "aadt", position: { lat: 3.152, lng: 101.705 }, label: "G", tone: "amber" as const, tooltip: "AADT Growth" },
];

export const criticalSegmentRanking = [
  { corridor: "Federal Highway", percent: 98, tone: "danger" as const },
  { corridor: "Jalan Tun Razak", percent: 94, tone: "danger" as const },
  { corridor: "MRR2", percent: 89, tone: "warning" as const },
  { corridor: "Jalan Kuching", percent: 83, tone: "amber" as const },
];

export const capacityIndicators = [
  { label: "AADT", value: "1.82M" },
  { label: "Lane Count", value: "2,438" },
  { label: "LOS Assessment", value: "E / F", tone: "danger" as const },
  { label: "V/C Ratio", value: "0.91", tone: "warning" as const },
  { label: "Road Growth Trend", value: "+8.4%", tone: "accent" as const },
];

export const roadPlanningPriority = [
  { corridor: "Federal Highway", vc: "1.04", priority: "High", tone: "danger" as const },
  { corridor: "Jalan Tun Razak", vc: "0.98", priority: "High", tone: "danger" as const },
  { corridor: "MRR2", vc: "0.89", priority: "Medium", tone: "warning" as const },
  { corridor: "Jalan Kuching", vc: "0.83", priority: "Medium", tone: "warning" as const },
];

export const scenarioSimulationImpact = [
  { scenario: "Lane Addition", benefit: "−18% Delay", tone: "success" as const },
  { scenario: "Smart Signals", benefit: "−12% Queue", tone: "success" as const },
  { scenario: "Road Upgrade", benefit: "+22% Capacity", tone: "accent" as const },
  { scenario: "Public Transport Shift", benefit: "−9% Demand", tone: "accent" as const },
];

export const capacityTrendAnnual = [
  { year: "2018", value: 55 },
  { year: "2019", value: 68 },
  { year: "2020", value: 75 },
  { year: "2021", value: 82 },
  { year: "2022", value: 88 },
  { year: "2023", value: 94 },
  { year: "2024", value: 99 },
];
