import type { Metadata } from "next";
import { Leaf } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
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
import { MultiLineChart } from "@/components/dashboard/multi-line-chart";
import { StackedBarChart } from "@/components/dashboard/stacked-bar-chart";
import {
  corridorCarbonHotspots,
  emissionTrend,
  impactBreakdown,
  mitigationScenarioComparison,
  sustainabilityCenter,
  sustainabilityPins,
  vehicleClassContribution,
} from "@/lib/data/sustainability";

export const metadata: Metadata = { title: "Sustainability & Carbon Emission Dashboard" };

export default function SustainabilityDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search corridor, emission zone, mitigation scenario..." userRole="Sustainability Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Sustainability Intelligence"
          title="Sustainability & Carbon Emission Dashboard"
          subtitle="Quantify the impact of traffic congestion on fuel consumption, vehicle idling, travel delay and carbon emission — and measure the benefit of traffic mitigation strategies."
          actions={<Button className="bg-success text-success-foreground hover:bg-success/90"><Leaf />Calculate Impact</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Carbon Emission" value="18.6 t" tone="danger" status="High" delta="estimated CO₂ today" />
          <KpiCard title="Fuel Wastage" value="7.4 kL" tone="warning" delta="congestion-related fuel loss" />
          <KpiCard title="Vehicle Idling" value="3.2k h" tone="warning" delta="total idle duration" />
          <KpiCard title="Travel Delay" value="9.8k h" tone="danger" delta="network delay hours" />
          <KpiCard title="Reduction Potential" value="24%" tone="success" status="Mitigation benefit" />
          <KpiCard title="Sustainability KPI" value="B+" tone="success" delta="current network score" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Emission Impact Map" contentClassName="p-0">
            <MapCard center={sustainabilityCenter} zoom={12} pins={sustainabilityPins} className="h-105" showTrafficToggle={false} />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Impact Breakdown" action={<StatusBadge tone="warning">Live model</StatusBadge>}>
              <div className="space-y-3">
                {impactBreakdown.map((row) => (
                  <div key={row.title}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{row.title}</span>
                      <StatusBadge tone={row.tone}>{row.value}</StatusBadge>
                    </div>
                    <Progress value={row.percent} aria-label={row.title} />
                    <p className="mt-1 text-xs text-muted-foreground">{row.detail}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <SectionCard title="Mitigation Scenarios" action={<span className="text-xs text-muted-foreground">Recalculate</span>}>
            <div className="grid grid-cols-2 gap-2">
              {mitigationScenarioComparison.map((s) => (
                <div key={s.title} className="rounded-md border border-border p-2.5 text-sm">
                  <b className="block">{s.title}</b>
                  <span className="block text-xs text-muted-foreground">{s.detail}</span>
                  <StatusBadge tone="success" className="mt-1.5">{s.impact}</StatusBadge>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Emission Trend" action={<StatusBadge>Today</StatusBadge>}>
            <MultiLineChart
              data={emissionTrend}
              xKey="time"
              series={[
                { key: "target", label: "Mitigation target", color: "var(--color-success)", dashed: true },
                { key: "fuel", label: "Fuel wastage", color: "var(--color-warning)" },
                { key: "co2", label: "CO₂ emission", color: "var(--color-danger)" },
              ]}
            />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <SectionCard title="Corridor Carbon Hotspots">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Corridor</TableHead>
                  <TableHead>Idle</TableHead>
                  <TableHead>CO₂</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {corridorCarbonHotspots.map((row) => (
                  <TableRow key={row.corridor}>
                    <TableCell>{row.corridor}</TableCell>
                    <TableCell>{row.idle}</TableCell>
                    <TableCell>{row.co2}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Vehicle Class Contribution" action={<span className="text-xs text-muted-foreground">By time period</span>}>
            <StackedBarChart
              data={vehicleClassContribution}
              xKey="period"
              series={[
                { key: "cars", label: "Private cars / vans", color: "var(--color-warning)" },
                { key: "hgv", label: "Heavy goods vehicles", color: "var(--color-danger)" },
                { key: "bus", label: "Bus / shared mobility", color: "var(--color-success)" },
              ]}
            />
          </SectionCard>
        </div>

        <DashboardFooter note="Carbon model updated 07/12/2021 11:50 AM ↻" />
      </div>
    </>
  );
}
