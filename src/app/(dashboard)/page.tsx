import type { Metadata } from "next";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { DashboardFilters } from "@/components/dashboard-filters";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { MiniStatGrid } from "@/components/dashboard/mini-stats";
import { MeterRow } from "@/components/dashboard/meter-row";
import { SectionCard } from "@/components/dashboard/section-card";
import { DonutChart } from "@/components/dashboard/donut-chart";
import { HeatmapGrid } from "@/components/dashboard/heatmap-grid";
import { Gauge } from "@/components/dashboard/gauge";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { Sparkline } from "@/components/dashboard/sparkline";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { StatusBadge, toneTextClasses } from "@/components/dashboard/status-badge";
import {
  bottomMetrics,
  executiveRanges,
  executiveZones,
  hourlyCongestionHeatmap,
  losDistribution,
  monthlyCongestion,
  tweetsByCategory,
  vehicleDistribution,
} from "@/lib/data/executive";

export const metadata: Metadata = { title: "Executive Dashboard" };

export default function ExecutiveDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search anything..." />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="National Intelligence Traffic Management Centre"
          title="Executive Dashboard"
          subtitle="Real-time overview of national traffic conditions"
          actions={
            <DashboardFilters zoneOptions={executiveZones} rangeOptions={executiveRanges} />
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="National Traffic Health Index"
            info="Composite score of congestion, incidents and flow reliability"
            value="72"
            unit="/100"
            tone="success"
            status="Good"
            delta="↑ 6 vs yesterday"
          >
            <Sparkline
              className="mt-2"
              tone="success"
              data={[30, 30, 18, 44, 6, 38, 20, 30, 30]}
            />
          </KpiCard>

          <KpiCard
            title="Congestion Summary"
            info="Share of network time spent in each congestion band"
            value="24.1%"
            tone="warning"
            status="Moderate"
            delta="↑ 3.4% vs yesterday"
          >
            <MiniStatGrid
              stats={[
                { label: "Smooth", value: "39.2%", tone: "success" },
                { label: "Moderate", value: "35.6%", tone: "warning" },
                { label: "Heavy", value: "21.1%", tone: "danger" },
                { label: "Severe", value: "4.1%", tone: "critical" },
              ]}
            />
          </KpiCard>

          <KpiCard
            title="Incident Summary"
            info="Reported incidents across the national network today"
            value="128"
            tone="danger"
            status="High"
            delta="↑ 18 vs yesterday"
          >
            <MiniStatGrid
              stats={[
                { label: "Accident", value: "45", tone: "danger" },
                { label: "Hazard", value: "31", tone: "warning" },
                { label: "Closure", value: "22", tone: "purple" },
                { label: "Others", value: "30", tone: "accent" },
              ]}
            />
          </KpiCard>

          <KpiCard title="Sustainability KPI" value="2.48" unit="kt" tone="success" delta="CO₂ Emission Today">
            <MiniStatGrid
              columns={2}
              stats={[
                { label: "Fuel Saved", value: "8.21 kL", tone: "success" },
                { label: "Time Saved", value: "12,340 h", tone: "success" },
              ]}
            />
          </KpiCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard
            title={
              <span className="flex items-center gap-2">
                Level of Service (LOS)
                <span className="text-xs font-normal text-muted-foreground">2026 YTD</span>
              </span>
            }
          >
            <div className="mb-3 flex items-end justify-between">
              <div>
                <div className="text-3xl font-extrabold text-success">71%</div>
                <p className="text-sm text-muted-foreground">A-C operating condition</p>
              </div>
              <StatusBadge tone="success">Network Stable</StatusBadge>
            </div>
            <div className="space-y-2">
              {losDistribution.map((row) => (
                <MeterRow
                  key={row.grade}
                  label={row.grade}
                  value={row.percent}
                  tone={row.tone}
                  valueLabel={`${row.percent}%`}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Total monitored corridors: 742 · Worst LOS concentrated in peak urban radial routes
            </p>
          </SectionCard>

          <SectionCard title="Vehicle Class Distribution" action={<StatusBadge>Today</StatusBadge>}>
            <DonutChart
              data={vehicleDistribution.map((v) => ({
                key: v.key,
                label: v.label,
                value: v.value,
                color: v.color,
              }))}
              centerLabel="Total"
              centerValue="1,246,394"
              centerUnit="Vehicles"
            />
            <div className="mt-3 space-y-2">
              {vehicleDistribution.map((v) => (
                <div key={v.key} className="grid grid-cols-[10px_1fr_auto_auto] items-center gap-2 text-sm">
                  <span className="size-2.5 rounded-full" style={{ background: v.color }} />
                  <span className="min-w-0 truncate text-muted-foreground">
                    {v.label} <small className="text-xs">{v.range}</small>
                  </span>
                  <b>{v.percent}</b>
                  <span className="text-muted-foreground">{v.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Tweets by Category" action={<span className="text-xs text-muted-foreground">2026 YTD</span>}>
            <div className="mb-3">
              <b className="text-lg">184,920</b>{" "}
              <span className="text-sm text-muted-foreground">classified posts</span>
            </div>
            <div className="space-y-2.5">
              {tweetsByCategory.map((row) => (
                <MeterRow
                  key={row.label}
                  label={row.label}
                  labelClassName="text-muted-foreground font-medium"
                  value={row.percent}
                  tone={row.tone}
                  valueLabel={row.value}
                />
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Hourly Congestion Level (Last 7 Days)">
            <HeatmapGrid {...hourlyCongestionHeatmap} />
          </SectionCard>

          <SectionCard title={<span>Rush Hour Time Lost <span className="text-xs font-normal text-muted-foreground">2026, W24</span></span>}>
            <div className="grid grid-cols-2 gap-4">
              <Gauge label="Morning (7AM - 10AM)" valueLabel="+18 min" percent={45} />
              <Gauge label="Evening (5PM - 8PM)" valueLabel="+24 min" percent={62} />
            </div>
          </SectionCard>

          <SectionCard title={<span>Congestion Level by Month <span className="text-xs font-normal text-muted-foreground">2026</span></span>}>
            <BarChartCard data={monthlyCongestion} xKey="month" yKey="value" valueSuffix="%" color="var(--color-accent)" />
            <p className="mt-2 text-xs text-muted-foreground">Jan-Jun actual · Jul-Dec projected trend</p>
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5">
          {bottomMetrics.map((metric) => (
            <SectionCard key={metric.title} title={<span>{metric.title} <span className="text-xs font-normal text-muted-foreground">{metric.time}</span></span>}>
              <div className={`text-3xl font-extrabold ${toneTextClasses[metric.tone]}`}>{metric.value}</div>
              <Sparkline tone={metric.tone} data={metric.data} className="mt-1" />
              {metric.delta ? <p className="text-xs text-muted-foreground">{metric.delta}</p> : null}
            </SectionCard>
          ))}
        </div>

        <DashboardFooter note="Data as of 09/06/2026 10:49 AM ↻" />
      </div>
    </>
  );
}
