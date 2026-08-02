import type { Metadata } from "next";
import { MapPin, Navigation } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  bestTimeToLeave,
  journeyCenter,
  journeyDestination,
  journeyOrigin,
  journeyPins,
  journeyRecommendation,
  journeyRoutes,
  routeCongestionStatus,
} from "@/lib/data/journey";

export const metadata: Metadata = { title: "Journey Planner" };

export default function JourneyDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search origin, destination, route..." userRole="Journey Operator" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Journey Planner"
          title="Journey Information Dashboard"
          subtitle="Route travel time, ETA, alternative routes and congestion status for journey decision support."
          actions={
            <Button>
              <Navigation />
              Calculate
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Route Travel Time" value="26" unit="min" tone="accent" status="Fastest" delta="selected route" />
          <KpiCard title="ETA" value="11:56" tone="success" delta="arrival estimate" />
          <KpiCard title="Alternative Routes" value="2" tone="purple" delta="shortest / cheapest" />
          <KpiCard title="Congestion Status" value="Moderate" tone="warning" delta="route-wide condition" />
          <KpiCard title="Distance" value="29.2" unit="km" tone="accent" delta="fastest route" />
          <KpiCard title="Estimated Cost" value="RM23.36" tone="success" delta="toll + fuel estimate" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-3.5">
            <SectionCard title="Route Input">
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 rounded-md border border-border p-2.5">
                  <MapPin className="size-4 shrink-0 text-success" />
                  <span className="min-w-0 truncate">{journeyOrigin}</span>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-border p-2.5">
                  <MapPin className="size-4 shrink-0 text-danger" />
                  <span className="min-w-0 truncate">{journeyDestination}</span>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm">Reset</Button>
                <Button variant="outline" size="sm">Depart Now</Button>
                <Button size="sm" className="ml-auto">Calculate</Button>
              </div>
            </SectionCard>

            {journeyRoutes.map((route) => (
              <SectionCard
                key={route.time}
                title={
                  <span className="flex flex-wrap gap-1.5">
                    {route.badges.map((b) => (
                      <StatusBadge key={b} tone="accent">{b}</StatusBadge>
                    ))}
                  </span>
                }
                action={<span className="text-lg font-extrabold">{route.time}</span>}
              >
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div><b className="block text-base">{route.distance}</b><span className="text-xs text-muted-foreground">Distance</span></div>
                  <div><b className="block text-base">{route.cost}</b><span className="text-xs text-muted-foreground">Cost</span></div>
                  <div><b className={`block text-base ${route.tone === "success" ? "text-success" : "text-warning"}`}>{route.congestion}</b><span className="text-xs text-muted-foreground">Congestion</span></div>
                </div>
              </SectionCard>
            ))}
          </div>

          <SectionCard title="Route Map" contentClassName="p-0">
            <MapCard center={journeyCenter} zoom={11} pins={journeyPins} className="h-120" />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Route Congestion Status" action={<StatusBadge tone="accent">Live</StatusBadge>}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Segment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Delay</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routeCongestionStatus.map((row) => (
                  <TableRow key={row.segment}>
                    <TableCell>{row.segment}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                    <TableCell>{row.delay}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Best Time to Leave" action={<StatusBadge tone="accent">Live</StatusBadge>}>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
              <StatusBadge tone="success">Leave now</StatusBadge>
              <span>26 min to destination · Arrive by <b>11:56 AM</b></span>
            </div>
            <BarChartCard data={bestTimeToLeave} xKey="label" yKey="value" valueSuffix="m" color="var(--color-accent)" />
            <p className="mt-2 text-xs text-muted-foreground">Traffic peaks at +45 min · ↓ 13 min saved vs. peak</p>
          </SectionCard>

          <SectionCard title="Journey Recommendation">
            <Table>
              <TableBody>
                {journeyRecommendation.map((row) => (
                  <TableRow key={row.label}>
                    <TableCell className="text-muted-foreground">{row.label}</TableCell>
                    <TableCell className="font-semibold">
                      {row.tone ? <StatusBadge tone={row.tone}>{row.value}</StatusBadge> : row.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>
        </div>

        <DashboardFooter note="Data as of 10/06/2026 11:30 AM ↻" />
      </div>
    </>
  );
}
