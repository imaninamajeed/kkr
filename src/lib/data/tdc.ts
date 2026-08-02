export const tdcDevices = ["SRT_VIDS_005", "A002F", "A037F", "CN095F"];
export const tdcRanges = ["Live", "Last 24 Hours", "Last 31 Days"];

export const tdcCenter = { lat: 3.1658, lng: 101.6642 };

export const tdcPins = [
  { id: "srt-vids-005", position: { lat: 3.1658, lng: 101.6642 }, label: "P1", tone: "success" as const, tooltip: "SRT_VIDS_005 · 82,430 vehicles" },
  { id: "a002f", position: { lat: 3.168853, lng: 101.698327 }, label: "P2", tone: "success" as const, tooltip: "A002F · LOS B" },
  { id: "a037f", position: { lat: 3.134666, lng: 101.696914 }, label: "P3", tone: "warning" as const, tooltip: "A037F · High density" },
  { id: "cn095f", position: { lat: 3.1524, lng: 101.7136 }, label: "P4", tone: "danger" as const, tooltip: "CN095F · LOS F" },
];

export const tdcDeviceList = [
  { id: "SRT_VIDS_005", tone: "success" as const, title: "SRT_VIDS_005_DUTA_RAMP_B_WB@LOOP1", subtitle: "Online · Jalan Duta Ramp · DBKL" },
  { id: "A002F", tone: "success" as const, title: "A002F", subtitle: "Online · Jalan Pahang · 3.168853, 101.698327" },
  { id: "A037F", tone: "warning" as const, title: "A037F", subtitle: "Watch · Jalan Damansara · high density" },
  { id: "A043F", tone: "success" as const, title: "A043F", subtitle: "Online · Jalan Syed Putra" },
  { id: "CN095F", tone: "danger" as const, title: "CN095F", subtitle: "Verify · severe density · LOS F" },
  { id: "WCESRO_CCTV_16", tone: "warning" as const, title: "WCESRO_CCTV_16_NNKSB2", subtitle: "Standby camera feed · KM6.8 SB" },
];

export const tdcDeviceInfo = {
  device: "SRT_VIDS_005_DUTA_RAMP_B_WB@LOOP1",
  status: "Normal",
  location: "Jalan Duta Ramp",
  speed: "46 km/h",
};

export const tdcTodayStatistic = [
  { label: "Class 1", value: "45,932 vehicles" },
  { label: "Class 2", value: "16,204 vehicles" },
  { label: "Class 3", value: "4,185 vehicles" },
  { label: "Total", value: "82,430 vehicles" },
];

export const tdcLosBreakdown = [
  { grade: "A", tone: "success" as const, count: 214 },
  { grade: "B", tone: "lime" as const, count: 186 },
  { grade: "C", tone: "amber" as const, count: 152 },
  { grade: "D", tone: "warning" as const, count: 98 },
  { grade: "E", tone: "danger" as const, count: 42 },
  { grade: "F", tone: "critical" as const, count: 16 },
];

export const tdcVolumeByInterval = [
  { date: "19/05", class1: 56, class2: 22, class3: 9 },
  { date: "24/05", class1: 52, class2: 20, class3: 9 },
  { date: "29/05", class1: 61, class2: 21, class3: 9 },
  { date: "03/06", class1: 48, class2: 18, class3: 13 },
  { date: "08/06", class1: 64, class2: 24, class3: 9 },
  { date: "10/06", class1: 72, class2: 22, class3: 13 },
];

export const vehicleClassReference = [
  { chip: "C1", color: "var(--color-chart-1)", type: "Motorcars, taxis, small MPVs", length: "2.30-5.00 m" },
  { chip: "C2", color: "var(--color-chart-2)", type: "Small vans, big MPVs, utilities", length: "5.00-5.50 m" },
  { chip: "C3", color: "var(--color-chart-3)", type: "Lorries and large vans", length: "5.50-8.00 m" },
  { chip: "C4", color: "var(--color-chart-4)", type: "Lorries with 3 axles and above", length: ">12.5 m" },
  { chip: "C5", color: "var(--color-chart-5)", type: "Buses", length: "8.00-12.5 m" },
  { chip: "C6", color: "var(--color-critical)", type: "Motorcycles and scooters", length: "0.00-2.30 m" },
];

export const sensorDataTable = [
  { device: "A002F", volume: "6,120", speed: "52 km/h", density: "Medium", los: "B", tone: "success" as const },
  { device: "A037F", volume: "8,430", speed: "41 km/h", density: "High", los: "D", tone: "warning" as const },
  { device: "A043F", volume: "4,880", speed: "61 km/h", density: "Low", los: "A", tone: "success" as const },
  { device: "CN095F", volume: "10,220", speed: "29 km/h", density: "Severe", los: "F", tone: "danger" as const },
];
