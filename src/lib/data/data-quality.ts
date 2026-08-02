export const dataQualityCenter = { lat: 3.148, lng: 101.693 };

export const agencyNodes = [
  { id: "jkr", position: { lat: 3.2, lng: 101.66 }, label: "JKR", tone: "success" as const, tooltip: "JKR · Road sensors · Healthy" },
  { id: "rtvm", position: { lat: 3.19, lng: 101.7 }, label: "RTV", tone: "success" as const, tooltip: "RTVM · Traffic camera · Healthy" },
  { id: "plus", position: { lat: 3.17, lng: 101.73 }, label: "PLS", tone: "warning" as const, tooltip: "PLUS · Toll data · Delayed" },
  { id: "bus-ops", position: { lat: 3.12, lng: 101.65 }, label: "BUS", tone: "danger" as const, tooltip: "Bus Operations · GTFS-RT · Errors" },
  { id: "google", position: { lat: 3.1, lng: 101.7 }, label: "GGL", tone: "success" as const, tooltip: "Google API · Maps / traffic · Healthy" },
  { id: "social", position: { lat: 3.08, lng: 101.74 }, label: "SOC", tone: "success" as const, tooltip: "Social Media · X / Facebook · Healthy" },
];

export const agencyHealthScore = [
  { agency: "JKR", percent: 98, tone: "success" as const },
  { agency: "RTVM", percent: 93, tone: "success" as const },
  { agency: "PLUS", percent: 82, tone: "warning" as const },
  { agency: "Bus Operations", percent: 77, tone: "danger" as const },
  { agency: "Google API", percent: 99, tone: "success" as const },
];

export const dataQualityDimensions = [
  { dimension: "Completeness", percent: 96, tone: "success" as const },
  { dimension: "Timeliness", percent: 89, tone: "accent" as const },
  { dimension: "Validity", percent: 92, tone: "success" as const },
  { dimension: "Usability", percent: 94, tone: "success" as const },
];

export const agencyStatus = [
  { agency: "JKR", feed: "Road sensors", status: "Healthy", tone: "success" as const },
  { agency: "RTVM", feed: "Traffic camera", status: "Healthy", tone: "success" as const },
  { agency: "PLUS", feed: "Toll data", status: "Delayed", tone: "warning" as const },
  { agency: "Bus Operations", feed: "GTFS-RT", status: "Errors", tone: "danger" as const },
  { agency: "Google API", feed: "Maps / traffic", status: "Healthy", tone: "success" as const },
  { agency: "Social Media", feed: "X / Facebook", status: "Healthy", tone: "success" as const },
];

export const validationErrorCategories = [
  { issue: "Missing Fields", count: 72, severity: "High", tone: "danger" as const },
  { issue: "Duplicate Records", count: 41, severity: "Medium", tone: "warning" as const },
  { issue: "Timestamp Errors", count: 38, severity: "Medium", tone: "warning" as const },
  { issue: "Invalid Coordinates", count: 32, severity: "High", tone: "danger" as const },
];

export const dailyDataVolume = [
  { day: "Mon", value: 1.6 },
  { day: "Tue", value: 2.0 },
  { day: "Wed", value: 2.3 },
  { day: "Thu", value: 1.9 },
  { day: "Fri", value: 2.4 },
  { day: "Sat", value: 2.2 },
  { day: "Sun", value: 1.8 },
];
