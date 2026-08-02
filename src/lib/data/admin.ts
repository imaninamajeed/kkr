export const adminUsers = [
  { email: "admin@nitmc.gov.my", detail: "Full access · last login 11:42 AM", role: "Admin", color: "var(--color-accent)" },
  { email: "operation.user@nitmc.gov.my", detail: "Operation dashboard + incident queue", role: "Operator", color: "var(--color-success)" },
  { email: "executive.viewer@nitmc.gov.my", detail: "Executive dashboard read-only", role: "Viewer", color: "var(--color-amber)" },
  { email: "planner@nitmc.gov.my", detail: "City planner + simulation tools", role: "Planner", color: "var(--color-purple)" },
  { email: "data.admin@nitmc.gov.my", detail: "Agency integration + data quality", role: "Data Admin", color: "var(--color-cyan)" },
  { email: "security.audit@nitmc.gov.my", detail: "Audit trail + security policy", role: "Security", color: "var(--color-danger)" },
];

export const analyticsModules = [
  { title: "Congestion Analytics", detail: "Flow, speed, delay and queue processing.", enabled: true },
  { title: "Incident Detection", detail: "CCTV, social media and operator event correlation.", enabled: true },
  { title: "Prediction Engine", detail: "AI congestion forecast and traffic dispersion.", enabled: true },
  { title: "Sustainability KPI", detail: "Fuel wastage, idle time and carbon estimate.", enabled: true },
  { title: "Social Media Intelligence", detail: "Sentiment and public concern analysis.", enabled: true },
  { title: "LLM Summary", detail: "Executive brief and incident narrative generation.", enabled: false },
];

export const thresholdManagement = [
  { label: "Congestion Severity", value: "85%", percent: 85, tone: "danger" as const },
  { label: "Queue Length Alert", value: "120 m", percent: 70, tone: "warning" as const },
  { label: "Speed Drop", value: "35%", percent: 55, tone: "warning" as const },
  { label: "Incident Confidence", value: "75%", percent: 75, tone: "accent" as const },
  { label: "Data Quality Score", value: "90%", percent: 90, tone: "success" as const },
];

export const rolePermissionMatrix = [
  { role: "Admin", dashboards: "All", configure: "Yes", approve: "Yes" },
  { role: "Operator", dashboards: "Operation, Map, Incident", configure: "Limited", approve: "No" },
  { role: "Planner", dashboards: "City Planner, Simulation", configure: "Scenario", approve: "No" },
  { role: "Executive", dashboards: "Executive", configure: "No", approve: "No" },
];

export const auditActivity = [
  { title: "Role updated", detail: "planner@nitmc.gov.my granted simulation access", time: "11:28" },
  { title: "Threshold changed", detail: "Congestion severity changed from 80% → 85%", time: "10:52" },
  { title: "Module enabled", detail: "Sustainability KPI switched on", time: "09:44" },
  { title: "New user added", detail: "operation.user@nitmc.gov.my", time: "09:10" },
];

export const accessTrend = [
  { day: "Mon", value: 62 },
  { day: "Tue", value: 78 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 74 },
  { day: "Sat", value: 49 },
];
