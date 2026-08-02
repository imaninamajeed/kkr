export const journeyCenter = { lat: 3.09, lng: 101.63 };

export const journeyOrigin = "Putra Heights, Putra Point Commercial Centre, Subang Jaya";
export const journeyDestination = "Bahagian Perancang Jalan, Kementerian Kerja Raya Malaysia";

export const journeyRoutes = [
  { badges: ["Fastest"], time: "26 min", distance: "29.2 km", cost: "RM23.36", congestion: "Moderate", tone: "warning" as const },
  { badges: ["Shortest", "Cheapest"], time: "32 min", distance: "27.1 km", cost: "RM21.66", congestion: "Light", tone: "success" as const },
];

export const journeyPins = [
  { id: "origin", position: { lat: 3.038, lng: 101.582 }, label: "A", tone: "success" as const, tooltip: "Origin: Putra Heights" },
  { id: "destination", position: { lat: 3.139, lng: 101.6869 }, label: "B", tone: "danger" as const, tooltip: "Destination: KKR Malaysia" },
];

export const routeCongestionStatus = [
  { segment: "Putra Heights → Subang", status: "Smooth", tone: "success" as const, delay: "+0 min" },
  { segment: "Subang → PJ", status: "Moderate", tone: "warning" as const, delay: "+4 min" },
  { segment: "PJ → KL", status: "Moderate", tone: "warning" as const, delay: "+6 min" },
  { segment: "KL Entry", status: "Heavy", tone: "danger" as const, delay: "+9 min" },
];

export const bestTimeToLeave = [
  { label: "Now", value: 26 },
  { label: "+15m", value: 28 },
  { label: "+30m", value: 31 },
  { label: "+45m", value: 39 },
  { label: "+60m", value: 34 },
];

export const journeyRecommendation = [
  { label: "Recommended Route", value: "Fastest" },
  { label: "Departure Advice", value: "Depart now", tone: "warning" as const },
  { label: "Alternative", value: "Shortest + Cheapest" },
  { label: "Time Saving", value: "−6 min faster", tone: "accent" as const },
  { label: "Public Advisory", value: "Expect KL entry delay" },
];
