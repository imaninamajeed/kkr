import type { Metadata } from "next";
import { RotateCw } from "lucide-react";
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
  busCenter,
  busRoutes,
  busVehicles,
  reliabilityTrend,
  scheduleAdherence,
  stopSequence,
} from "@/lib/data/bus";

export const metadata: Metadata = { title: "Bus Dashboard" };

export default function BusDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search bus route, stop, terminal..." userRole="Bus Operator" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Public Transport Operations"
          title="Bus Dashboard"
          subtitle="Bus ETA, route delay, schedule adherence and service reliability for Klang Valley bus operations."
          actions={
            <Button>
              <RotateCw />
              Refresh ETA
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Bus ETA" value="6" unit="min" tone="accent" status="Next arrival" delta="BD664" />
          <KpiCard title="Route Delay" value="+4" unit="min" tone="warning" delta="average corridor delay" />
          <KpiCard title="Schedule Adherence" value="91" unit="%" tone="success" status="On schedule" />
          <KpiCard title="Service Reliability" value="96" unit="%" tone="success" delta="trip completion rate" />
          <KpiCard title="Active Buses" value="38" tone="accent" delta="currently tracked" />
          <KpiCard title="Affected Stops" value="5" tone="danger" delta="delayed arrival points" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1fr_1fr]">
          <SectionCard title="Klang Valley Bus Services" action={<StatusBadge tone="accent">7 routes</StatusBadge>}>
            <div className="flex flex-col gap-1.5">
              {busRoutes.map((route) => (
                <div
                  key={route.route}
                  className={`flex items-center gap-3 rounded-md border p-2.5 text-sm ${
                    route.active ? "border-accent bg-accent/5" : "border-border"
                  }`}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">
                    {route.route}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{route.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{route.detail}</span>
                  </span>
                  <StatusBadge tone={route.tone}>ETA {route.eta}</StatusBadge>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Live Bus Tracking" contentClassName="p-0">
            <MapCard
              center={busCenter}
              zoom={11}
              pins={busVehicles.map((v) => ({ id: v.id, position: v.position, label: v.label, tone: v.tone, tooltip: v.id }))}
              className="min-h-105"
            />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Route Stop Sequence" action={<StatusBadge>Route 710</StatusBadge>}>
            <div className="space-y-2">
              {stopSequence.map((stop) => (
                <div
                  key={stop.stop}
                  className={`rounded-md border p-2.5 text-sm ${stop.active ? "border-accent bg-accent/5" : "border-border"}`}
                >
                  <b className="block">{stop.stop}</b>
                  <span className="text-xs text-muted-foreground">{stop.detail}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Schedule Adherence">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route</TableHead>
                  <TableHead>On-Time</TableHead>
                  <TableHead>Delay</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scheduleAdherence.map((row) => (
                  <TableRow key={row.route}>
                    <TableCell className="font-semibold">{row.route}</TableCell>
                    <TableCell>{row.onTime}</TableCell>
                    <TableCell>{row.delay}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Service Reliability Trend">
            <BarChartCard data={reliabilityTrend} xKey="day" yKey="value" valueSuffix="%" color="var(--color-success)" />
            <p className="mt-2 text-xs text-muted-foreground">Trip completion rate by day · Target ≥ 80%</p>
          </SectionCard>
        </div>

        <DashboardFooter note="Bus feed updated 07/12/2021 11:41 AM ↻" />
      </div>
    </>
  );
}
