import type { Metadata } from "next";
import { Play } from "lucide-react";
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
  aiModelInputs,
  congestionFormationTimeline,
  dispersionPattern,
  forecastQueue,
  mitigationScenarios,
  predictiveCenter,
  predictivePins,
} from "@/lib/data/predictive";

export const metadata: Metadata = { title: "Predictive Congestion & Traffic Dispersion" };

export default function PredictiveDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search corridor, incident, prediction zone..." userRole="AI Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="AI Traffic Prediction"
          title="Predictive Congestion & Traffic Dispersion"
          subtitle="Forecast congestion formation and dispersion patterns using AI models fed by video analytics, traffic count, speed, historical data, incidents and crowdsourced signals."
          actions={<Button><Play />Run Forecast</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Congestion Risk" value="82%" tone="danger" status="High" delta="formation probability" />
          <KpiCard title="Prediction Confidence" value="91%" tone="accent" delta="AI model confidence" />
          <KpiCard title="Dispersion Time" value="42 min" tone="warning" delta="estimated recovery" />
          <KpiCard title="Affected Corridors" value="7" tone="purple" delta="linked traffic spread" />
          <KpiCard title="Incident Impact" value="+18%" tone="danger" delta="delay growth forecast" />
          <KpiCard title="Crowd Signals" value="124" tone="accent" delta="public reports detected" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Prediction Map" contentClassName="p-0">
            <MapCard center={predictiveCenter} zoom={12} pins={predictivePins} className="h-105" />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Forecast Queue" action={<StatusBadge tone="danger">4 at risk</StatusBadge>}>
              <div className="space-y-3">
                {forecastQueue.map((row) => (
                  <div key={row.corridor}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <b>{row.corridor}</b>
                      <StatusBadge tone={row.tone}>{row.probability}%</StatusBadge>
                    </div>
                    <Progress value={row.probability} aria-label={row.corridor} />
                    <p className="mt-1 text-xs text-muted-foreground">{row.detail}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="AI Model Inputs" action={<StatusBadge tone="success">6 Active</StatusBadge>}>
              <div className="grid grid-cols-2 gap-2">
                {aiModelInputs.map((input) => (
                  <div key={input.title} className="rounded-md border border-border p-2.5 text-sm">
                    <b className="block">{input.title}</b>
                    <span className="text-xs text-muted-foreground">{input.detail}</span>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Congestion Formation Timeline" action={<StatusBadge>Next 120 min</StatusBadge>}>
            <MultiLineChart
              data={congestionFormationTimeline}
              xKey="minute"
              series={[
                { key: "baseline", label: "Baseline", color: "var(--color-success)", dashed: true },
                { key: "current", label: "Current trend", color: "var(--color-accent)" },
                { key: "forecast", label: "Forecast high", color: "var(--color-danger)", dashed: true },
              ]}
            />
          </SectionCard>

          <SectionCard title="Traffic Dispersion Pattern">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Source</TableHead>
                  <TableHead>Spreads To</TableHead>
                  <TableHead>ETA</TableHead>
                  <TableHead>Risk</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dispersionPattern.map((row) => (
                  <TableRow key={row.source}>
                    <TableCell>{row.source}</TableCell>
                    <TableCell>{row.spreadsTo}</TableCell>
                    <TableCell>{row.eta}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.risk}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Mitigation Scenario" action={<span className="text-xs text-muted-foreground">Recalculate</span>}>
            <div className="space-y-3">
              {mitigationScenarios.map((s) => (
                <div key={s.title}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <b>{s.title}</b>
                    <StatusBadge tone="success">{s.impact}</StatusBadge>
                  </div>
                  <Progress value={s.value} aria-label={s.title} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <DashboardFooter note="AI forecast updated 07/12/2021 11:45 AM ↻" />
      </div>
    </>
  );
}
