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
  agencyHealthScore,
  agencyNodes,
  agencyStatus,
  dailyDataVolume,
  dataQualityCenter,
  dataQualityDimensions,
  validationErrorCategories,
} from "@/lib/data/data-quality";

export const metadata: Metadata = { title: "Data Quality & Agency Integration Health" };

export default function DataQualityDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search agency, API, data feed, integration..." userRole="Data Steward" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Data Governance"
          title="Data Quality & Agency Integration Health Dashboard"
          subtitle="Monitor whether data from all participating agencies is complete, timely, valid and usable across all NITMC integrations."
          actions={<Button><RotateCw />Refresh</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Agency Feeds" value="28" delta="active integrations" />
          <KpiCard title="Data Health" value="94%" tone="success" status="Good" delta="overall score" />
          <KpiCard title="API Uptime" value="99.7%" tone="success" delta="last 30 days" />
          <KpiCard title="Validation Errors" value="183" tone="danger" status="Needs review" />
          <KpiCard title="Delayed Feeds" value="4" tone="warning" delta="feeds behind schedule" />
          <KpiCard title="Integration Score" value="91" tone="accent" status="Stable" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[1.15fr_0.85fr]">
          <SectionCard title="Agency Integration Network" contentClassName="p-0">
            <MapCard center={dataQualityCenter} zoom={10} pins={agencyNodes} className="h-105" showTrafficToggle={false} />
          </SectionCard>

          <div className="flex flex-col gap-3.5">
            <SectionCard title="Agency Health Score">
              <div className="space-y-3">
                {agencyHealthScore.map((row) => (
                  <div key={row.agency}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{row.agency}</span>
                      <StatusBadge tone={row.tone}>{row.percent}%</StatusBadge>
                    </div>
                    <Progress value={row.percent} aria-label={row.agency} />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Data Quality Dimensions">
              <div className="space-y-3">
                {dataQualityDimensions.map((row) => (
                  <div key={row.dimension}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span>{row.dimension}</span>
                      <StatusBadge tone={row.tone}>{row.percent}%</StatusBadge>
                    </div>
                    <Progress value={row.percent} aria-label={row.dimension} />
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Agency Status">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agency</TableHead>
                  <TableHead>Feed</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agencyStatus.map((row) => (
                  <TableRow key={row.agency}>
                    <TableCell>{row.agency}</TableCell>
                    <TableCell>{row.feed}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.status}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Validation Error Categories">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Issue Type</TableHead>
                  <TableHead>Count</TableHead>
                  <TableHead>Severity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {validationErrorCategories.map((row) => (
                  <TableRow key={row.issue}>
                    <TableCell>{row.issue}</TableCell>
                    <TableCell>{row.count}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.severity}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Daily Data Volume">
            <BarChartCard data={dailyDataVolume} xKey="day" yKey="value" valueSuffix="M" color="var(--color-accent)" />
          </SectionCard>
        </div>

        <DashboardFooter note="Last sync 07/12/2021 11:55 AM ↻" />
      </div>
    </>
  );
}
