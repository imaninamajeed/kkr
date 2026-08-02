export const cityPlannerCenter = { lat: 3.16, lng: 101.67 };

export const planningTools = [
  { id: "road", label: "Road", active: true },
  { id: "junction", label: "Junction", active: false },
  { id: "bus-stop", label: "Bus Stop", active: false },
  { id: "parking", label: "Parking", active: false },
  { id: "isochrone", label: "Isochrone", active: false },
  { id: "isodistance", label: "Isodistance", active: false },
  { id: "drawing", label: "Drawing", active: false },
  { id: "text", label: "Text", active: false },
];

export const planningAssets = [
  { title: "WR101 — Kepong", detail: "State: Kuala Lumpur · Route: 54 · KM 12.3", coord: "3.206162, 101.667094" },
  { title: "BR999 — Bukit Bintang", detail: "Route: 66 · KM 23.3 · T1-2", coord: "3.139, 101.6869" },
  { title: "Isochrone 10 Min", detail: "Mode: walk · accessibility catchment", coord: "3.133831, 101.655887" },
  { title: "Planning Drawing", detail: "Proposed link and alignment sketch", coord: "Road reserve review" },
];

export const cityPlannerPins = [
  { id: "wr101", position: { lat: 3.206162, lng: 101.667094 }, label: "A", tone: "success" as const, tooltip: "WR101 — Kepong" },
  { id: "br999", position: { lat: 3.139, lng: 101.6869 }, label: "P", tone: "accent" as const, tooltip: "BR999 — Bukit Bintang" },
  { id: "iso", position: { lat: 3.133831, lng: 101.655887 }, label: "10", tone: "warning" as const, tooltip: "Isochrone 10 Min" },
];

export const roadPlanningPriority = [
  { name: "WR101 — Kepong", status: "High", tone: "danger" as const, value: 91 },
  { name: "BR999 — Bukit Bintang", status: "Medium", tone: "warning" as const, value: 68 },
  { name: "Damansara Link", status: "Medium", tone: "amber" as const, value: 61 },
  { name: "Seputeh Corridor", status: "Low", tone: "success" as const, value: 38 },
];

export const aadtVcTable = [
  { corridor: "WR101 — Kepong", aadt: "54k", vc: "0.91", los: "D", tone: "danger" as const },
  { corridor: "Bukit Bintang", aadt: "48k", vc: "0.82", los: "C", tone: "warning" as const },
  { corridor: "Damansara", aadt: "39k", vc: "0.76", los: "C", tone: "warning" as const },
  { corridor: "Seputeh", aadt: "24k", vc: "0.58", los: "B", tone: "success" as const },
];

export const simulationImpact = [
  { scenario: "Base", value: 0.91 },
  { scenario: "Signal", value: 0.79 },
  { scenario: "Lane+", value: 0.72 },
  { scenario: "Transit", value: 0.61 },
];
