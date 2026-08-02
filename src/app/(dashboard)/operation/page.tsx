import type { Metadata } from "next";
import { Route, Waypoints } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { DashboardFilters } from "@/components/dashboard-filters";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import {
  corridorLos,
  hotspotTrend,
  incidentAlerts,
  mapLayerGroups,
  operationCenter,
  operationPins,
  operationRanges,
  operationZones,
  operatorActions,
  routeTravelTimes,
} from "@/lib/data/operation";

export const metadata: Metadata = { title: "Operation Dashboard" };

export default function OperationDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search road, incident, bus, junction..." userRole="Operator" />
      <div className="mx-auto w-full max-w-[1680px] flex-1 p-6">
        <PageHeader
          eyebrow="National Intelligence Traffic Management Centre"
          title="Operation Dashboard"
          subtitle="Live congestion, incident alerts, queue, delay, hotspots and operator action control view."
          actions={<DashboardFilters zoneOptions={operationZones} rangeOptions={operationRanges} />}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Live Congestion" value="31%" tone="warning" status="Moderate" delta="zone average" />
          <KpiCard title="Incident Alert" value="24" tone="danger" status="8 critical" delta="require action" />
          <KpiCard title="Queue Length" value="6.4 km" tone="accent" status="Top corridor" delta="Jalan Pudu" />
          <KpiCard title="Average Delay" value="+18 min" tone="danger" delta="rush-hour travel loss" />
          <KpiCard title="Hotspots" value="17" tone="warning" delta="active congestion clusters" />
          <KpiCard title="Operator Action" value="12/18" tone="success" status="In progress" delta="response tasks" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.4fr_0.85fr]">
          <SectionCard title="Live Congestion Map" contentClassName="p-0">
            <MapCard center={operationCenter} zoom={12} pins={operationPins} className="h-137" />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Incident Alert Queue" action={<StatusBadge tone="danger">Live</StatusBadge>}>
              <ul className="space-y-2">
                {incidentAlerts.map((alert) => (
                  <li key={alert.title} className="flex items-center gap-2.5 rounded-md border border-border p-2.5 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{alert.title}</span>
                      <span className="block text-xs text-muted-foreground">{alert.detail}</span>
                    </span>
                    <StatusBadge tone={alert.tone}>{alert.badge}</StatusBadge>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Operator Actions">
              <div className="grid grid-cols-2 gap-2">
                {operatorActions.map((action) => (
                  <button
                    key={action.title}
                    type="button"
                    className="rounded-md border border-border p-2.5 text-left text-sm transition-colors hover:bg-muted"
                  >
                    <span className="block font-semibold">{action.title}</span>
                    <span className="block text-xs text-muted-foreground">{action.detail}</span>
                  </button>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Map Layers">
              <ul className="space-y-2">
                {mapLayerGroups.map((group) => (
                  <li key={group.title} className="flex items-center gap-2.5 rounded-md border border-border p-2.5 text-sm">
                    {group.active ? <Waypoints className="size-4 text-accent" /> : <Route className="size-4 text-cyan" />}
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{group.title}</span>
                      <span className="block text-xs text-muted-foreground">{group.detail}</span>
                    </span>
                    <StatusBadge tone={group.active ? "success" : "danger"}>
                      {group.active ? "On" : "Off"}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Route Travel Time & Delay">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route</TableHead>
                  <TableHead>Travel Time</TableHead>
                  <TableHead>Congestion</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routeTravelTimes.map((row) => (
                  <TableRow key={row.route}>
                    <TableCell>{row.route}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.time}</StatusBadge></TableCell>
                    <TableCell><Progress value={row.congestion} aria-label={`${row.route} congestion`} className="w-24" /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="LOS / Queue by Corridor">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>LOS</TableHead>
                  <TableHead>Queue</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {corridorLos.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.los}</StatusBadge></TableCell>
                    <TableCell>{row.queue}</TableCell>
                    <TableCell>{row.action}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Hotspot Trend">
            <BarChartCard data={hotspotTrend} xKey="time" yKey="value" color="var(--color-warning)" />
          </SectionCard>
        </div>

        <DashboardFooter note="Data as of 07/12/2021 11:30 AM ↻" />
      </div>
    </>
  );
}
