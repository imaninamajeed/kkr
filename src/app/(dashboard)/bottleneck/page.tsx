import type { Metadata } from "next";
import { Crosshair } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  bottleneckCenter,
  bottleneckPins,
  capacityIndicators,
  capacityTrendAnnual,
  criticalSegmentRanking,
  roadPlanningPriority,
  scenarioSimulationImpact,
} from "@/lib/data/bottleneck";

export const metadata: Metadata = { title: "Bottleneck & Capacity Utilisation Dashboard" };

export default function BottleneckDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search corridor, junction, bottleneck, capacity..." userRole="Planning Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Infrastructure Intelligence"
          title="Bottleneck & Capacity Utilisation Dashboard"
          subtitle="Identify roads and junctions approaching or exceeding capacity to support infrastructure prioritisation, road planning and investment decisions."
          actions={<Button><Crosshair />Run Analysis</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Critical Segments" value="18" tone="danger" status="Over capacity" />
          <KpiCard title="Avg V/C Ratio" value="0.91" tone="warning" delta="volume / capacity" />
          <KpiCard title="LOS E/F" value="27%" tone="danger" delta="of network segments" />
          <KpiCard title="AADT Growth" value="+8.4%" tone="accent" delta="year-on-year" />
          <KpiCard title="Capacity Utilisation" value="88%" tone="warning" status="Near limit" />
          <KpiCard title="Planning Priority" value="12" tone="success" delta="corridors flagged" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="National Capacity Hotspots" contentClassName="p-0">
            <MapCard center={bottleneckCenter} zoom={12} pins={bottleneckPins} className="h-105" showTrafficToggle={false} />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Critical Segment Ranking">
              <div className="space-y-3">
                {criticalSegmentRanking.map((row) => (
                  <div key={row.corridor}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{row.corridor}</span>
                      <StatusBadge tone={row.tone}>{row.percent}%</StatusBadge>
                    </div>
                    <Progress value={row.percent} aria-label={row.corridor} />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Capacity Indicators">
              <div className="space-y-2 text-sm">
                {capacityIndicators.map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <b>{row.label}</b>
                    {row.tone ? (
                      <StatusBadge tone={row.tone}>{row.value}</StatusBadge>
                    ) : (
                      <span>{row.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Road Planning Priority">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Corridor</TableHead>
                  <TableHead>V/C</TableHead>
                  <TableHead>Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roadPlanningPriority.map((row) => (
                  <TableRow key={row.corridor}>
                    <TableCell>{row.corridor}</TableCell>
                    <TableCell>{row.vc}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.priority}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Scenario Simulation Impact">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Scenario</TableHead>
                  <TableHead>Benefit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scenarioSimulationImpact.map((row) => (
                  <TableRow key={row.scenario}>
                    <TableCell>{row.scenario}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.benefit}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Capacity Trend (Annual)">
            <BarChartCard data={capacityTrendAnnual} xKey="year" yKey="value" valueSuffix="%" color="var(--color-warning)" />
          </SectionCard>
        </div>

        <DashboardFooter note="Analysis run 07/12/2021 11:55 AM ↻" />
      </div>
    </>
  );
}
