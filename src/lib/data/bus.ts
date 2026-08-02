export const busCenter = { lat: 3.09, lng: 101.56 };

export const busRoutes = [
  { route: "710", tone: "accent" as const, name: "Klang — Hab Pasar Seni, KL", detail: "Inbound active · 6 stops monitored", eta: "6m", active: true },
  { route: "104", tone: "neutral" as const, name: "Hab Bas Kipark — Kota Raya", detail: "Normal route speed", eta: "9m", active: false },
  { route: "105", tone: "warning" as const, name: "Kuala Selangor — Bestari Jaya", detail: "Moderate route delay", eta: "14m", active: false },
  { route: "740", tone: "danger" as const, name: "Klang — Kapar — Kuala Selangor", detail: "One vehicle delayed", eta: "21m", active: false },
  { route: "120", tone: "neutral" as const, name: "Perumahan Awam Jinjang Utara — Kota Raya", detail: "On schedule", eta: "8m", active: false },
  { route: "451", tone: "danger" as const, name: "Bandar Kajang — Hab Lebuh Pudu", detail: "Heavy CBD traffic impact", eta: "25m", active: false },
  { route: "107", tone: "neutral" as const, name: "Selangor Omnibus Station — Kota Raya", detail: "Reliable service", eta: "11m", active: false },
];

export const busVehicles = [
  { id: "BD664", position: { lat: 3.045, lng: 101.445 }, tone: "success" as const, label: "1" },
  { id: "BD580", position: { lat: 3.06, lng: 101.49 }, tone: "success" as const, label: "2" },
  { id: "BD714", position: { lat: 3.08, lng: 101.53 }, tone: "danger" as const, label: "3" },
  { id: "KL110", position: { lat: 3.135, lng: 101.694 }, tone: "success" as const, label: "4" },
];

export const stopSequence = [
  { stop: "BD664 — Hentian Klang (POS) B", detail: "ETA 6 min · scheduled 11:48", active: true },
  { stop: "BD581 — Kompleks MAIS Klang", detail: "ETA 9 min · delay +2 min", active: false },
  { stop: "BD614 — Bukit Kuda", detail: "ETA 13 min · delay +3 min", active: false },
  { stop: "PJ605 — Mentari Court 2", detail: "ETA 31 min · heavy traffic", active: false },
  { stop: "KL110 — Hab Pasar Seni", detail: "ETA 52 min · terminal arrival", active: false },
];

export const scheduleAdherence = [
  { route: "710", onTime: "91%", delay: "+4m", status: "Good", tone: "success" as const },
  { route: "104", onTime: "88%", delay: "+5m", status: "Watch", tone: "warning" as const },
  { route: "740", onTime: "74%", delay: "+11m", status: "Late", tone: "danger" as const },
  { route: "451", onTime: "79%", delay: "+9m", status: "Watch", tone: "warning" as const },
];

export const reliabilityTrend = [
  { day: "Mon", value: 78 },
  { day: "Tue", value: 86 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 91 },
  { day: "Fri", value: 72 },
  { day: "Sat", value: 84 },
];
