import type { LucideIcon } from "lucide-react";
import {
  Home,
  Command,
  RadioTower,
  Waypoints,
  Bus,
  Navigation,
  LandPlot,
  Sparkles,
  Map as MapIcon,
  BrainCircuit,
  Leaf,
  ShieldAlert,
  TrendingDown,
  DatabaseZap,
  UserCog,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type NavSection = {
  label: string | null;
  items: NavItem[];
};

export const navSections: NavSection[] = [
  {
    label: null,
    items: [{ label: "Executive Dashboard", href: "/", icon: Home }],
  },
  {
    label: "Operation",
    items: [
      { label: "Operation Dashboard", href: "/operation", icon: Command },
      { label: "Traffic Data Collector", href: "/tdc", icon: RadioTower },
      { label: "Smart Traffic Light", href: "/smart-traffic-light", icon: Waypoints },
      { label: "Bus", href: "/bus", icon: Bus },
      { label: "Journey Planner", href: "/journey", icon: Navigation },
      { label: "City Planner", href: "/city-planner", icon: LandPlot },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Social Media Dashboard", href: "/social", icon: Sparkles },
      { label: "Map Service Dashboard", href: "/map-service", icon: MapIcon },
      { label: "Predictive Analytics", href: "/predictive", icon: BrainCircuit },
      { label: "Sustainability Dashboard", href: "/sustainability", icon: Leaf },
      { label: "Road Safety Dashboard", href: "/road-safety", icon: ShieldAlert },
      { label: "Bottleneck Dashboard", href: "/bottleneck", icon: TrendingDown },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Data Quality Dashboard", href: "/data-quality", icon: DatabaseZap },
      { label: "Admin Area", href: "/admin", icon: UserCog },
    ],
  },
];

export const navItems: NavItem[] = navSections.flatMap((section) => section.items);
