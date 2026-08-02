export const operationZones = ["Kuala Lumpur", "Central Klang Valley", "Ampang", "Bangsar"];
export const operationRanges = ["Live", "Today", "Last 7 Days"];

export const operationCenter = { lat: 3.139, lng: 101.6869 };

export const operationPins = [
  { id: "j-204", position: { lat: 3.1569, lng: 101.7136 }, label: "J1", tone: "success" as const, tooltip: "Junction J-204 Tun Razak · Adaptive timing · 81% flow" },
  { id: "j-118", position: { lat: 3.1428, lng: 101.7008 }, label: "J2", tone: "warning" as const, tooltip: "Junction J-118 Jalan Pudu · Queue priority · 68% flow" },
  { id: "j-332", position: { lat: 3.1499, lng: 101.7602 }, label: "J3", tone: "danger" as const, tooltip: "Junction J-332 Ampang · Fault watch · 54% flow" },
  { id: "b-112", position: { lat: 3.1466, lng: 101.7118 }, label: "B1", tone: "accent" as const, tooltip: "Bus stop B112 Bukit Bintang · Crowded · 4 min headway" },
  { id: "b-209", position: { lat: 3.1621, lng: 101.7139 }, label: "B2", tone: "warning" as const, tooltip: "Bus stop B209 Ampang Park · Delayed · 12 min headway" },
  { id: "b-318", position: { lat: 3.1292, lng: 101.6791 }, label: "B3", tone: "accent" as const, tooltip: "Bus stop B318 Bangsar · Normal · 7 min headway" },
];

export const incidentAlerts = [
  { title: "Accident · Jalan Pudu Lama", detail: "Severe delay, 8 min additional travel time", tone: "danger" as const, badge: "High" },
  { title: "Road Closure · Jalan Chan Sow Lin", detail: "2.5 km affected, diversion required", tone: "warning" as const, badge: "Watch" },
  { title: "Tweet Signal · Traffic complaint", detail: "Public concern detected near Imbi", tone: "accent" as const, badge: "Verify" },
];

export const operatorActions = [
  { title: "Verify Incident", detail: "CCTV / social confirmation" },
  { title: "Dispatch Response", detail: "Route enforcement / recovery" },
  { title: "Issue Advisory", detail: "Google, Twitter, dashboard alert" },
  { title: "Monitor Clearance", detail: "Queue and delay recovery" },
];

export const mapLayerGroups = [
  { title: "TDC + Junction + Bus", detail: "Live device overlays enabled", active: true },
  { title: "Traffic + Social Signals", detail: "Congestion and public feedback overlays", active: false },
];

export const routeTravelTimes = [
  { route: "Jalan Chan Sow Lin", time: "5 min (+3)", tone: "warning" as const, congestion: 56 },
  { route: "Jalan Dato' Onn", time: "4 min (+0)", tone: "success" as const, congestion: 18 },
  { route: "Jalan Pudu Lama", time: "8 min (+5)", tone: "danger" as const, congestion: 69 },
  { route: "Jalan Raja Abdullah", time: "1 min (+0)", tone: "success" as const, congestion: 7 },
];

export const corridorLos = [
  { name: "Jalan Chan Sow Lin", los: "A", tone: "success" as const, queue: "0.4 km", action: "Monitor" },
  { name: "Jalan Dato' Onn", los: "D", tone: "warning" as const, queue: "1.2 km", action: "Optimise" },
  { name: "Jalan Pudu Lama", los: "F", tone: "danger" as const, queue: "3.8 km", action: "Escalate" },
  { name: "Jalan Raja Abdullah", los: "F", tone: "danger" as const, queue: "1.0 km", action: "Dispatch" },
];

export const hotspotTrend = [
  { time: "8AM", value: 33 },
  { time: "10AM", value: 58 },
  { time: "12PM", value: 78 },
  { time: "2PM", value: 92 },
  { time: "4PM", value: 68 },
  { time: "6PM", value: 58 },
];
