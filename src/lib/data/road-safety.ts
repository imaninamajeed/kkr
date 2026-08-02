export const roadSafetyCenter = { lat: 3.148, lng: 101.693 };

export const roadSafetyPins = [
  { id: "tun-razak", position: { lat: 3.157, lng: 101.7113 }, label: "!", tone: "critical" as const, tooltip: "Jalan Tun Razak · Accident cluster" },
  { id: "speed-drop", position: { lat: 3.14, lng: 101.685 }, label: "S", tone: "warning" as const, tooltip: "Speed Drop + Queue" },
  { id: "road-damage", position: { lat: 3.152, lng: 101.705 }, label: "R", tone: "critical" as const, tooltip: "Road Damage Report" },
  { id: "cctv", position: { lat: 3.145, lng: 101.695 }, label: "C", tone: "amber" as const, tooltip: "CCTV Abnormal Event" },
];

export const topRiskLocations = [
  { location: "Jalan Tun Razak", score: 86, tone: "danger" as const, detail: "Accident cluster + speed drop + social reports" },
  { location: "Federal Highway", score: 78, tone: "warning" as const, detail: "Congestion recurrence + CCTV abnormal event" },
  { location: "Jalan Kuching", score: 71, tone: "amber" as const, detail: "Road damage + public complaint trend" },
  { location: "MRR2 Gombak", score: 56, tone: "accent" as const, detail: "Moderate incident recurrence" },
];

export const riskFactorInputs = [
  { title: "Accident Records", detail: "Historical crash and incident data" },
  { title: "Congestion Pattern", detail: "Recurring queue and bottleneck trend" },
  { title: "Speed Drops", detail: "Sudden speed reduction detection" },
  { title: "Social Reports", detail: "Complaints and public concern signals" },
  { title: "Road Damage", detail: "Pothole, flood and obstruction reports" },
  { title: "CCTV Events", detail: "Abnormal stopping, hazard and near-miss" },
];

export const riskTrend = [
  { day: "D1", blackspot: 20, speed: 12, cctv: 8 },
  { day: "D4", blackspot: 26, speed: 18, cctv: 10 },
  { day: "D7", blackspot: 22, speed: 22, cctv: 14 },
  { day: "D10", blackspot: 36, speed: 26, cctv: 16 },
  { day: "D13", blackspot: 42, speed: 30, cctv: 20 },
  { day: "D16", blackspot: 56, speed: 36, cctv: 24 },
  { day: "D19", blackspot: 48, speed: 40, cctv: 26 },
  { day: "D21", blackspot: 70, speed: 46, cctv: 30 },
];

export const blackspotDetail = [
  { location: "Jalan Tun Razak", accident: 12, speed: "‑38%", risk: "High", tone: "danger" as const },
  { location: "Federal Highway", accident: 9, speed: "‑31%", risk: "High", tone: "danger" as const },
  { location: "Jalan Kuching", accident: 7, speed: "‑24%", risk: "Medium", tone: "warning" as const },
  { location: "MRR2 Gombak", accident: 5, speed: "‑18%", risk: "Watch", tone: "accent" as const },
];

export const recommendedActions = [
  { action: "Deploy warning signage", urgency: "Now", tone: "danger" as const },
  { action: "Inspect road damage", urgency: "Today", tone: "warning" as const },
  { action: "Review signal timing", urgency: "Today", tone: "warning" as const },
  { action: "Increase CCTV monitoring", urgency: "Watch", tone: "accent" as const },
  { action: "Prepare blackspot report", urgency: "Weekly", tone: "success" as const },
];
