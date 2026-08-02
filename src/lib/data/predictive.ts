export const predictiveCenter = { lat: 3.148, lng: 101.693 };

export const predictivePins = [
  { id: "formation", position: { lat: 3.157, lng: 101.7113 }, label: "!", tone: "danger" as const, tooltip: "Jalan Tun Razak · Formation in 18 min" },
  { id: "growth", position: { lat: 3.1428, lng: 101.7008 }, label: "G", tone: "warning" as const, tooltip: "Federal Highway · Spillback in 26 min" },
  { id: "dispersion", position: { lat: 3.148, lng: 101.712 }, label: "D", tone: "accent" as const, tooltip: "Dispersion zone" },
];

export const forecastQueue = [
  { corridor: "Jalan Tun Razak", probability: 82, tone: "danger" as const, detail: "Congestion forming in 18 min · Speed dropping" },
  { corridor: "Federal Highway", probability: 68, tone: "warning" as const, detail: "Likely spillback to feeder roads" },
  { corridor: "Jalan Kuching", probability: 61, tone: "amber" as const, detail: "Queue growth after speed drop detected" },
  { corridor: "MRR2", probability: 44, tone: "accent" as const, detail: "Low-to-moderate spread risk" },
];

export const aiModelInputs = [
  { title: "Video Analytics", detail: "Vehicle count, queue, density" },
  { title: "Traffic Count", detail: "Volume, class, occupancy" },
  { title: "Speed Data", detail: "Speed drop and reliability index" },
  { title: "Historical Pattern", detail: "Peak, trend, recurrence" },
  { title: "Incident Data", detail: "Crash, closure, hazard" },
  { title: "Crowdsourced", detail: "Social media and public reports" },
];

export const congestionFormationTimeline = [
  { minute: 0, baseline: 40, current: 38, forecast: 20 },
  { minute: 30, baseline: 48, current: 55, forecast: 35 },
  { minute: 60, baseline: 58, current: 78, forecast: 60 },
  { minute: 90, baseline: 68, current: 95, forecast: 82 },
  { minute: 120, baseline: 80, current: 108, forecast: 98 },
];

export const dispersionPattern = [
  { source: "Tun Razak", spreadsTo: "KLCC / Ampang", eta: "18 min", risk: "High", tone: "danger" as const },
  { source: "Federal Hwy", spreadsTo: "Petaling Jaya", eta: "26 min", risk: "Med", tone: "warning" as const },
  { source: "Jalan Kuching", spreadsTo: "Sentul", eta: "34 min", risk: "Med", tone: "warning" as const },
  { source: "MRR2", spreadsTo: "Gombak", eta: "44 min", risk: "Low", tone: "accent" as const },
];

export const mitigationScenarios = [
  { title: "Signal timing adjustment", impact: "−12%", value: 62 },
  { title: "Incident lane clearance", impact: "−24%", value: 82 },
  { title: "Route advisory broadcast", impact: "−9%", value: 48 },
  { title: "Public transport priority", impact: "−7%", value: 38 },
];
