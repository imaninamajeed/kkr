"use client";

import { useMemo, useState } from "react";
import { TrafficCone } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { DashboardFilters } from "@/components/dashboard-filters";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { DeviceList } from "@/components/dashboard/device-list";
import { JunctionDiagram } from "@/components/dashboard/junction-diagram";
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
import {
  approachQueueDelay,
  junctions,
  phasePerformance,
  signalEfficiency,
  smartRanges,
} from "@/lib/data/smart-traffic-light";

export default function SmartTrafficLightPage() {
  const [selectedId, setSelectedId] = useState(junctions[0].id);
  const selected = useMemo(
    () => junctions.find((j) => j.id === selectedId) ?? junctions[0],
    [selectedId],
  );

  return (
    <>
      <Topbar searchPlaceholder="Search junction, phase, approach, LOS..." userRole="Signal Operator" />
      <div className="mx-auto w-full max-w-[1680px] flex-1 p-6">
        <PageHeader
          eyebrow="Smart Traffic Light"
          title="Smart Traffic Light Dashboard"
          subtitle="Junction delay, queue, phase performance and signal efficiency monitoring."
          actions={
            <DashboardFilters
              zoneLabel="Junction"
              zoneOptions={junctions.map((j) => j.label)}
              rangeOptions={smartRanges}
            />
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Junction Delay" value={String(selected.delay)} unit="s" tone="danger" status="High" delta="average vehicle delay" />
          <KpiCard title="Queue Length" value={String(selected.queue)} unit="m" tone="warning" delta="critical approach arm" />
          <KpiCard title="Phase Performance" value={String(selected.phases)} tone="accent" status="Active" delta="signal phases" />
          <KpiCard title="Signal Efficiency" value={selected.efficiency} tone="success" delta="cycle utilisation score" />
          <KpiCard title="Cycle Failure Risk" value={selected.risk} tone="warning" delta="oversaturated cycles" />
          <KpiCard title="Timing Action" value={String(selected.actions)} tone="purple" delta="phases need review" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[0.85fr_1.15fr]">
          <SectionCard title="Junctions" action={<StatusBadge tone="accent">515 online</StatusBadge>}>
            <DeviceList
              rows={junctions.map((j) => ({
                id: j.id,
                tone: j.tone,
                title: `${j.id} · ${j.subtitle}`,
                subtitle: j.status,
              }))}
              selectedId={selectedId}
              onSelect={setSelectedId}
              icon={<TrafficCone className="size-4 shrink-0 text-muted-foreground" />}
            />
          </SectionCard>

          <SectionCard title="Signal Map" contentClassName="p-0">
            <MapCard
              center={selected.position}
              zoom={15}
              pins={junctions.map((j) => ({
                id: j.id,
                position: j.position,
                label: j.id,
                tone: j.tone,
                tooltip: `${j.label} · Delay ${j.delay}s`,
              }))}
              className="h-95"
            />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <SectionCard title={<span>{selected.id} · Site Graphic <StatusBadge tone="accent">{selected.phases} phases</StatusBadge></span>}>
            <JunctionDiagram
              layout={selected.siteLayout}
              phaseLabels={selected.phaseLabels}
              siteLabel={`TCS ${selected.id}`}
              siteType={selected.siteType}
              phaseCount={selected.phases}
            />
          </SectionCard>

          <SectionCard title="21-Day Junction Delay" action={<StatusBadge tone="danger">High</StatusBadge>}>
            <BarChartCard
              data={selected.delayPattern.map((value, i) => ({ day: `D${i + 1}`, value }))}
              xKey="day"
              yKey="value"
              color="var(--color-danger)"
            />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Phase Performance">
            <div className="grid grid-cols-2 gap-2">
              {phasePerformance.map((p) => (
                <div
                  key={p.phase}
                  className="rounded-md border border-border p-2.5 text-sm"
                >
                  <b className="block">{p.phase}</b>
                  <span
                    className={
                      p.tone === "warning"
                        ? "text-warning"
                        : p.tone === "danger"
                          ? "text-danger"
                          : "text-muted-foreground"
                    }
                  >
                    {p.detail}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Queue & Delay by Approach">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Approach</TableHead>
                  <TableHead>Queue</TableHead>
                  <TableHead>Delay</TableHead>
                  <TableHead>LOS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {approachQueueDelay.map((row) => (
                  <TableRow key={row.approach}>
                    <TableCell>{row.approach}</TableCell>
                    <TableCell>{row.queue}</TableCell>
                    <TableCell>{row.delay}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.los}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Signal Efficiency">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Metric</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {signalEfficiency.map((row) => (
                  <TableRow key={row.metric}>
                    <TableCell>{row.metric}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                    <TableCell>{row.value}</TableCell>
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
