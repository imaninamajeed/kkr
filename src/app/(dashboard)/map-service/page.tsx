import type { Metadata } from "next";
import { RotateCw } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { HeatmapGrid } from "@/components/dashboard/heatmap-grid";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  liveRoutes,
  mapServiceAreas,
  mapServiceCenter,
  mapServicePins,
  odTravelTimeMatrix,
  routeCongestionHeatmap,
  travelTimeTrend,
} from "@/lib/data/map-service";

export const metadata: Metadata = { title: "Map Service Dashboard" };

export default function MapServiceDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search location, route, origin-destination..." userRole="Map Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Map Service / Google API"
          title="Map Service Dashboard"
          subtitle="Travel time from Google API, route congestion and origin-destination travel time intelligence."
          actions={
            <Button>
              <RotateCw />
              Reload API
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="API Travel Time" value="17" unit="min" tone="accent" status="Selected route" delta="Damansara → Seputeh" />
          <KpiCard title="Route Congestion" value="Moderate" tone="warning" delta="+2 min above usual" />
          <KpiCard title="O-D Travel Time" value="26" unit="min" tone="danger" status="Worst route" delta="Wangsa Maju → Cheras" />
          <KpiCard title="Routes Monitored" value="48" tone="accent" delta="live Google routes" />
          <KpiCard title="Average Delay" value="+4" unit="min" tone="warning" delta="current network delay" />
          <KpiCard title="API Health" value="99" unit="%" tone="success" status="Normal" delta="service availability" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Route Map" contentClassName="p-0">
            <MapCard center={mapServiceCenter} zoom={12} pins={mapServicePins} className="h-105" />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Areas & Routes">
              <Select defaultValue={mapServiceAreas[0]}>
                <SelectTrigger className="w-full" aria-label="Filter by area">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mapServiceAreas.map((area) => (
                    <SelectItem key={area} value={area}>{area}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">✓ Select All</Button>
                <Button variant="outline" size="sm">✕ Unselect</Button>
              </div>
            </SectionCard>

            <SectionCard title="Live Routes" action={<StatusBadge tone="accent">Google API</StatusBadge>}>
              <div className="space-y-2">
                {liveRoutes.map((route) => (
                  <div key={route.name} className="rounded-md border border-border p-2.5 text-sm">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{route.timestamp}</span>
                      <StatusBadge tone={route.tone}>{route.status}</StatusBadge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="min-w-0 truncate font-semibold">{route.name}</span>
                      <span className="ml-2 shrink-0 text-lg font-extrabold">{route.time}<small className="text-xs font-normal">min</small></span>
                    </div>
                    <span className="text-xs text-muted-foreground">{route.meta}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="O-D Travel Time Matrix">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Origin</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {odTravelTimeMatrix.map((row) => (
                  <TableRow key={`${row.origin}-${row.destination}`}>
                    <TableCell>{row.origin}</TableCell>
                    <TableCell>{row.destination}</TableCell>
                    <TableCell className="font-semibold">{row.time}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Route Congestion Heatmap">
            <HeatmapGrid {...routeCongestionHeatmap} />
          </SectionCard>

          <SectionCard title="Travel Time Trend">
            <BarChartCard data={travelTimeTrend} xKey="time" yKey="value" valueSuffix="m" color="var(--color-warning)" />
            <p className="mt-2 text-xs text-muted-foreground">Average travel time (min) by hour · Peak congestion at 2 PM</p>
          </SectionCard>
        </div>

        <DashboardFooter note="Google API layer updated 09/11/2021 02:38 PM ↻" />
      </div>
    </>
  );
}
