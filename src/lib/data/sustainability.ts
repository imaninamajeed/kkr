export const sustainabilityCenter = { lat: 3.148, lng: 101.693 };

export const sustainabilityPins = [
  { id: "reduced", position: { lat: 3.16, lng: 101.665 }, label: "♧", tone: "success" as const, tooltip: "Reduced emission zone" },
  { id: "high-co2", position: { lat: 3.157, lng: 101.711 }, label: "!", tone: "danger" as const, tooltip: "High CO₂ zone" },
  { id: "fuel", position: { lat: 3.14, lng: 101.685 }, label: "F", tone: "warning" as const, tooltip: "Fuel wastage hotspot" },
];

export const impactBreakdown = [
  { title: "Fuel Wastage Estimation", value: "7.4 kL", tone: "warning" as const, percent: 74, detail: "Based on congestion speed and idle time" },
  { title: "Carbon Emission Estimation", value: "18.6 t", tone: "danger" as const, percent: 86, detail: "CO₂ equivalent from traffic delay" },
  { title: "Travel Delay Cost", value: "RM 412k", tone: "warning" as const, percent: 67, detail: "Productivity time loss estimate" },
  { title: "Carbon Reduction KPI", value: "24%", tone: "success" as const, percent: 24, detail: "Expected improvement after mitigation" },
];

export const mitigationScenarioComparison = [
  { title: "Signal Optimisation", detail: "Adjust cycle timing to reduce queue build-up", impact: "−8% CO₂" },
  { title: "Incident Clearance", detail: "Faster response reduces idle duration", impact: "−14% CO₂" },
  { title: "Route Diversion", detail: "Spread load across alternate corridors", impact: "−9% CO₂" },
  { title: "Bus Priority", detail: "Reduce private vehicle dependency", impact: "−11% CO₂" },
  { title: "Demand Management", detail: "Peak hour staggering and pricing", impact: "−18% CO₂" },
  { title: "Green Wave Timing", detail: "Coordinated signal progression", impact: "−12% CO₂" },
];

export const emissionTrend = [
  { time: "6AM", fuel: 20, co2: 25, target: 30 },
  { time: "8AM", fuel: 32, co2: 40, target: 29 },
  { time: "10AM", fuel: 44, co2: 55, target: 27 },
  { time: "12PM", fuel: 55, co2: 68, target: 25 },
  { time: "2PM", fuel: 63, co2: 78, target: 23 },
  { time: "4PM", fuel: 52, co2: 62, target: 21 },
  { time: "6PM", fuel: 60, co2: 74, target: 19 },
  { time: "8PM", fuel: 68, co2: 84, target: 18 },
];

export const corridorCarbonHotspots = [
  { corridor: "Federal Highway", idle: "820 h", co2: "4.8 t", status: "High", tone: "danger" as const },
  { corridor: "Jalan Tun Razak", idle: "690 h", co2: "3.9 t", status: "High", tone: "danger" as const },
  { corridor: "MRR2", idle: "510 h", co2: "2.7 t", status: "Med", tone: "warning" as const },
  { corridor: "Jalan Kuching", idle: "330 h", co2: "1.8 t", status: "Med", tone: "warning" as const },
];

export const vehicleClassContribution = [
  { period: "AM", cars: 58, hgv: 25, bus: 17, total: "7.2 t" },
  { period: "Mid", cars: 52, hgv: 30, bus: 18, total: "5.8 t" },
  { period: "PM", cars: 48, hgv: 38, bus: 14, total: "8.9 t" },
  { period: "Night", cars: 62, hgv: 22, bus: 16, total: "4.1 t" },
];
