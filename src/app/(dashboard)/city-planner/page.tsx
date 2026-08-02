"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { Progress } from "@/components/ui/progress";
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
  aadtVcTable,
  cityPlannerCenter,
  cityPlannerPins,
  planningAssets,
  planningTools,
  roadPlanningPriority,
  simulationImpact,
} from "@/lib/data/city-planner";

export default function CityPlannerPage() {
  const [activeTool, setActiveTool] = useState(planningTools[0].id);

  return (
    <>
      <Topbar searchPlaceholder="Search road, route, zone, planning asset..." userRole="City Planner" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Planning Intelligence"
          title="City Planner Dashboard"
          subtitle="Accessibility, simulation, AADT, V/C ratio and road planning priority for infrastructure planning."
          actions={
            <Button>
              <Play />
              Run Scenario
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Accessibility" value="82" unit="%" tone="accent" status="10-min reach" delta="priority zones covered" />
          <KpiCard title="Simulation" value="3" tone="purple" delta="active planning scenarios" />
          <KpiCard title="AADT" value="54" unit="k" tone="warning" delta="average daily traffic" />
          <KpiCard title="V/C Ratio" value="0.91" tone="danger" status="Near capacity" />
          <KpiCard title="LOS Risk" value="D" tone="warning" delta="critical corridor rating" />
          <KpiCard title="Planning Priority" value="High" tone="danger" delta="road upgrade candidate" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-3.5">
            <SectionCard title="Planning Toolset">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {planningTools.map((tool) => (
                  <Button
                    key={tool.id}
                    type="button"
                    variant={activeTool === tool.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTool(tool.id)}
                  >
                    {tool.label}
                  </Button>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Planning Assets" action={<StatusBadge tone="accent">4 items</StatusBadge>}>
              <div className="space-y-2">
                {planningAssets.map((asset) => (
                  <div key={asset.title} className="rounded-md border border-border p-2.5 text-sm">
                    <b className="block">{asset.title}</b>
                    <span className="block text-xs text-muted-foreground">{asset.detail}</span>
                    <span className="mt-1 block font-mono text-xs text-muted-foreground">◉ {asset.coord}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Planning Map" contentClassName="p-0">
            <MapCard center={cityPlannerCenter} zoom={12} pins={cityPlannerPins} className="h-115" />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Road Planning Priority">
            <div className="space-y-3">
              {roadPlanningPriority.map((row) => (
                <div key={row.name}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <b>{row.name}</b>
                    <StatusBadge tone={row.tone}>{row.status}</StatusBadge>
                  </div>
                  <Progress value={row.value} aria-label={row.name} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="AADT & V/C Ratio">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Corridor</TableHead>
                  <TableHead>AADT</TableHead>
                  <TableHead>V/C</TableHead>
                  <TableHead>LOS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aadtVcTable.map((row) => (
                  <TableRow key={row.corridor}>
                    <TableCell>{row.corridor}</TableCell>
                    <TableCell className="font-semibold">{row.aadt}</TableCell>
                    <TableCell>{row.vc}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.los}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Simulation Impact" action={<StatusBadge>V/C Reduction</StatusBadge>}>
            <BarChartCard data={simulationImpact} xKey="scenario" yKey="value" color="var(--color-warning)" />
            <p className="mt-2 text-xs text-muted-foreground">V/C ratio by scenario · Transit modal shift yields best outcome</p>
          </SectionCard>
        </div>

        <DashboardFooter note="Planning layer updated 07/12/2021 10:07 AM ↻" />
      </div>
    </>
  );
}
