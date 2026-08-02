import type { JunctionLayout } from "@/components/dashboard/junction-diagram";
import type { Tone } from "@/components/dashboard/status-badge";

export type Junction = {
  id: string;
  label: string;
  subtitle: string;
  position: { lat: number; lng: number };
  tone: Tone;
  delay: number;
  queue: number;
  phases: number;
  efficiency: string;
  risk: string;
  actions: number;
  siteType: string;
  siteLayout: JunctionLayout;
  phaseLabels: string[];
  delayPattern: number[];
  status: string;
};

export const junctions: Junction[] = [
  { id: "107", label: "Junction 107", subtitle: "Jalan Tun Perak / Leboh Ampang", position: { lat: 3.148691, lng: 101.696996 }, tone: "danger", delay: 42, queue: 390, phases: 8, efficiency: "84%", risk: "12%", actions: 4, siteType: "Signalised cross junction", siteLayout: "cross", phaseLabels: ["A", "B", "E", "F"], delayPattern: [48, 52, 43, 57, 62, 54, 71, 66, 58, 76], status: "High delay" },
  { id: "104", label: "Junction 104", subtitle: "Jalan Tun Perak / Jalan Raja Laut", position: { lat: 3.150993, lng: 101.695167 }, tone: "warning", delay: 35, queue: 340, phases: 8, efficiency: "80%", risk: "10%", actions: 3, siteType: "Offset four-arm junction", siteLayout: "offset", phaseLabels: ["A", "C", "D", "F"], delayPattern: [34, 38, 42, 37, 45, 49, 41, 53, 47, 51], status: "Queue watch" },
  { id: "108", label: "Junction 108", subtitle: "Jalan Tun Perak / Jalan H.S. Lee", position: { lat: 3.148321, lng: 101.697487 }, tone: "success", delay: 24, queue: 180, phases: 6, efficiency: "88%", risk: "6%", actions: 1, siteType: "T-junction with protected turn", siteLayout: "t", phaseLabels: ["A", "B", "C", "D"], delayPattern: [22, 24, 20, 28, 31, 26, 29, 33, 27, 30], status: "Normal timing" },
  { id: "113", label: "Junction 113", subtitle: "Jalan Gereja / Jalan Raja Chulan", position: { lat: 3.148632, lng: 101.699351 }, tone: "success", delay: 22, queue: 160, phases: 6, efficiency: "90%", risk: "5%", actions: 1, siteType: "Y-junction signal control", siteLayout: "y", phaseLabels: ["A", "B", "E", "F2"], delayPattern: [20, 22, 25, 23, 27, 29, 24, 31, 26, 28], status: "Normal timing" },
  { id: "121", label: "Junction 121", subtitle: "Jalan Sultan Ismail / Jalan Ampang", position: { lat: 3.157042, lng: 101.711351 }, tone: "warning", delay: 39, queue: 310, phases: 8, efficiency: "81%", risk: "11%", actions: 3, siteType: "Five-arm urban junction", siteLayout: "five-arm", phaseLabels: ["A", "B", "C", "E"], delayPattern: [31, 35, 38, 34, 42, 47, 44, 50, 46, 54], status: "PM peak queue" },
  { id: "126", label: "Junction 126", subtitle: "Jalan Pudu / Jalan Imbi", position: { lat: 3.144826, lng: 101.713716 }, tone: "danger", delay: 56, queue: 460, phases: 10, efficiency: "73%", risk: "18%", actions: 5, siteType: "Offset junction with slip lane", siteLayout: "slip", phaseLabels: ["A", "D", "E", "G"], delayPattern: [44, 51, 48, 57, 61, 59, 68, 72, 66, 79], status: "Split failure risk" },
  { id: "132", label: "Junction 132", subtitle: "Jalan Raja Chulan / Jalan Bukit Bintang", position: { lat: 3.148381, lng: 101.708871 }, tone: "success", delay: 27, queue: 190, phases: 6, efficiency: "89%", risk: "6%", actions: 1, siteType: "Compact four-arm junction", siteLayout: "compact", phaseLabels: ["A", "B", "C", "F"], delayPattern: [25, 28, 24, 30, 33, 29, 31, 35, 30, 32], status: "Coordinated flow" },
  { id: "145", label: "Junction 145", subtitle: "Jalan Kuching / Jalan Ipoh", position: { lat: 3.174982, lng: 101.681912 }, tone: "warning", delay: 41, queue: 360, phases: 8, efficiency: "79%", risk: "13%", actions: 3, siteType: "Wide arterial cross junction", siteLayout: "arterial", phaseLabels: ["A", "B", "D", "H"], delayPattern: [36, 39, 44, 40, 46, 52, 49, 55, 51, 58], status: "Heavy approach demand" },
  { id: "158", label: "Junction 158", subtitle: "Jalan Bangsar / Jalan Maarof", position: { lat: 3.128892, lng: 101.679262 }, tone: "success", delay: 24, queue: 175, phases: 6, efficiency: "91%", risk: "4%", actions: 1, siteType: "T-junction corridor signal", siteLayout: "t-reverse", phaseLabels: ["A", "B", "C", "D"], delayPattern: [21, 23, 22, 26, 28, 25, 29, 31, 27, 30], status: "Normal timing" },
  { id: "166", label: "Junction 166", subtitle: "Jalan Loke Yew / Jalan Chan Sow Lin", position: { lat: 3.128219, lng: 101.711046 }, tone: "warning", delay: 37, queue: 330, phases: 8, efficiency: "82%", risk: "10%", actions: 2, siteType: "Skewed industrial junction", siteLayout: "skew", phaseLabels: ["A", "C", "E", "F"], delayPattern: [33, 36, 39, 35, 41, 45, 43, 48, 44, 50], status: "Queue watch" },
  { id: "174", label: "Junction 174", subtitle: "Jalan Cheras / Jalan Peel", position: { lat: 3.132215, lng: 101.726825 }, tone: "danger", delay: 53, queue: 430, phases: 10, efficiency: "75%", risk: "17%", actions: 5, siteType: "Large multi-phase junction", siteLayout: "large", phaseLabels: ["A", "B", "E", "G"], delayPattern: [46, 49, 55, 52, 60, 63, 58, 69, 64, 73], status: "High delay" },
  { id: "189", label: "Junction 189", subtitle: "Jalan Duta / Jalan Semantan", position: { lat: 3.157826, lng: 101.665219 }, tone: "success", delay: 26, queue: 205, phases: 6, efficiency: "88%", risk: "6%", actions: 1, siteType: "Roundabout metered entry", siteLayout: "roundabout", phaseLabels: ["A", "B", "D", "F"], delayPattern: [24, 26, 25, 29, 31, 28, 30, 34, 29, 32], status: "Stable corridor" },
];

export const smartRanges = ["All Day", "AM Peak", "PM Peak"];

export const phasePerformance = [
  { phase: "Phase A", detail: "Green 38s · Split 16%", tone: "neutral" as Tone },
  { phase: "Phase B", detail: "Green 42s · Split 18%", tone: "neutral" as Tone },
  { phase: "Phase C", detail: "Green 32s · Split 14%", tone: "neutral" as Tone },
  { phase: "Phase D", detail: "Green 45s · Split 19%", tone: "neutral" as Tone },
  { phase: "Phase E", detail: "Queue high · review", tone: "warning" as Tone },
  { phase: "Phase F", detail: "Delay high · review", tone: "danger" as Tone },
];

export const approachQueueDelay = [
  { approach: "Jalan Tun Perak", queue: "390m", delay: "42s", los: "D", tone: "warning" as Tone },
  { approach: "Leboh Ampang", queue: "210m", delay: "28s", los: "B", tone: "success" as Tone },
  { approach: "Jalan Raja Laut", queue: "340m", delay: "55s", los: "E", tone: "danger" as Tone },
  { approach: "Jalan Hang Lekiu", queue: "160m", delay: "22s", los: "B", tone: "success" as Tone },
];

export const signalEfficiency = [
  { metric: "Cycle Utilisation", status: "Good", tone: "success" as Tone, value: "84%" },
  { metric: "Lost Time", status: "Watch", tone: "warning" as Tone, value: "16s" },
  { metric: "Cycle Failure", status: "Watch", tone: "warning" as Tone, value: "12%" },
  { metric: "Recommended Action", status: "Optimise", tone: "purple" as Tone, value: "Phase E/F" },
];
