export const mapServiceCenter = { lat: 3.12, lng: 101.66 };

export const mapServiceAreas = ["All Areas", "Kuala Lumpur", "Damansara", "Cheras", "Wangsa Maju", "Gombak"];

export const mapServicePins = [
  { id: "wangsa-cheras", position: { lat: 3.205, lng: 101.735 }, label: "90", tone: "danger" as const, tooltip: "Wangsa Maju → Jln Cheras · Heavy" },
  { id: "damansara", position: { lat: 3.155, lng: 101.635 }, label: "19", tone: "amber" as const, tooltip: "Damansara Heights → Bukit Seputeh · Moderate" },
  { id: "smooth-1", position: { lat: 3.148, lng: 101.665 }, label: "5", tone: "success" as const, tooltip: "Bukit Damansara → Jalan Duta · Smooth" },
];

export const liveRoutes = [
  { name: "Wangsa Maju → Jalan Cheras", timestamp: "09 Nov 21 · 2:30 PM", status: "Heavy", tone: "danger" as const, meta: "12.2 km · 9 min above usual", time: "26" },
  { name: "Damansara Heights → Bukit Seputeh", timestamp: "09 Nov 21 · 2:38 PM", status: "Moderate", tone: "warning" as const, meta: "10.3 km · 2 min above usual", time: "17" },
  { name: "Bukit Damansara → Jalan Duta", timestamp: "09 Nov 21 · 2:30 PM", status: "Smooth", tone: "success" as const, meta: "2.7 km · normal travel time", time: "4" },
  { name: "Taman Duta → Jalan Syed Putra", timestamp: "09 Nov 21 · 2:30 PM", status: "Moderate", tone: "warning" as const, meta: "3.7 km · 1 min above usual", time: "6" },
];

export const odTravelTimeMatrix = [
  { origin: "Wangsa Maju", destination: "Jln Cheras", time: "26 min", status: "Heavy", tone: "danger" as const },
  { origin: "Damansara Heights", destination: "Bukit Seputeh", time: "17 min", status: "Moderate", tone: "warning" as const },
  { origin: "Hulu Langat", destination: "Jalan Duta", time: "4 min", status: "Smooth", tone: "success" as const },
  { origin: "Gombak", destination: "Jln Syed Putra", time: "6 min", status: "Moderate", tone: "warning" as const },
];

export const travelTimeTrend = [
  { time: "8AM", value: 17 },
  { time: "10AM", value: 21 },
  { time: "12PM", value: 25 },
  { time: "2PM", value: 34 },
  { time: "4PM", value: 29 },
  { time: "6PM", value: 23 },
];

const heatmapLevels = ["smooth", "moderate", "heavy", "severe"] as const;
const heatmapRows = ["R1", "R2", "R3", "R4", "R5", "R6", "R7"];
const heatmapCols = Array.from({ length: 16 }, (_, i) => `${i}`);

export const routeCongestionHeatmap = {
  rows: heatmapRows,
  columns: heatmapCols,
  cells: heatmapRows.map((_, r) =>
    heatmapCols.map((_, c) => {
      const v = (r * 13 + c * 7) % 100;
      return heatmapLevels[v > 78 ? 3 : v > 58 ? 2 : v > 34 ? 1 : 0];
    }),
  ),
};
