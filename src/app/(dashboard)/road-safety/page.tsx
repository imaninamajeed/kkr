import type { Metadata } from "next";
import { Crosshair } from "lucide-react";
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
import {
  blackspotDetail,
  recommendedActions,
  riskFactorInputs,
  riskTrend,
  roadSafetyCenter,
  roadSafetyPins,
  topRiskLocations,
} from "@/lib/data/road-safety";

export const metadata: Metadata = { title: "Road Safety Risk & Blackspot Intelligence" };

export default function RoadSafetyDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search blackspot, accident, speed drop, road damage..." userRole="Safety Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Safety Intelligence"
          title="Road Safety Risk & Blackspot Intelligence Dashboard"
          subtitle="Identify road safety risk areas using accident records, congestion patterns, speed drops, social media reports, road damage reports and CCTV-based abnormal event detection."
          actions={<Button><Crosshair />Generate Risk Map</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Safety Risk Score" value="86" tone="danger" status="High" delta="blackspot risk" />
          <KpiCard title="Blackspots" value="14" tone="danger" delta="active risk areas" />
          <KpiCard title="Accident Records" value="38" tone="warning" delta="last 30 days" />
          <KpiCard title="Speed Drops" value="61" tone="danger" delta="abnormal drops detected" />
          <KpiCard title="Road Damage" value="22" tone="warning" delta="reports pending" />
          <KpiCard title="CCTV Events" value="17" tone="purple" delta="abnormal event detection" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Risk Map" contentClassName="p-0">
            <MapCard center={roadSafetyCenter} zoom={12} pins={roadSafetyPins} className="h-105" showTrafficToggle={false} />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Top Risk Locations">
              <div className="space-y-3">
                {topRiskLocations.map((row) => (
                  <div key={row.location}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{row.location}</span>
                      <StatusBadge tone={row.tone}>{row.score}</StatusBadge>
                    </div>
                    <Progress value={row.score} aria-label={row.location} />
                    <p className="mt-1 text-xs text-muted-foreground">{row.detail}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Risk Factor Inputs">
              <div className="grid grid-cols-2 gap-2">
                {riskFactorInputs.map((f) => (
                  <div key={f.title} className="rounded-md border border-border p-2.5 text-sm">
                    <b className="block">{f.title}</b>
                    <span className="text-xs text-muted-foreground">{f.detail}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Risk Trend">
            <MultiLineChart
              data={riskTrend}
              xKey="day"
              series={[
                { key: "blackspot", label: "Blackspot Risk", color: "var(--color-danger)" },
                { key: "speed", label: "Speed Drops", color: "var(--color-warning)" },
                { key: "cctv", label: "CCTV Events", color: "var(--color-purple)", dashed: true },
              ]}
            />
          </SectionCard>

          <SectionCard title="Blackspot Detail">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Location</TableHead>
                  <TableHead>Accident</TableHead>
                  <TableHead>Speed</TableHead>
                  <TableHead>Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blackspotDetail.map((row) => (
                  <TableRow key={row.location}>
                    <TableCell>{row.location}</TableCell>
                    <TableCell>{row.accident}</TableCell>
                    <TableCell>{row.speed}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.risk}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Recommended Action">
            <div className="space-y-2">
              {recommendedActions.map((row) => (
                <div key={row.action} className="flex items-center justify-between rounded-md border border-border p-2.5 text-sm">
                  <span>{row.action}</span>
                  <StatusBadge tone={row.tone}>{row.urgency}</StatusBadge>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <DashboardFooter note="Risk model updated 07/12/2021 11:55 AM ↻" />
      </div>
    </>
  );
}
