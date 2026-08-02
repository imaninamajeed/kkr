import type { Metadata } from "next";
import { RotateCw } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { Progress } from "@/components/ui/progress";
import { LineChartCard } from "@/components/dashboard/line-chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { Button } from "@/components/ui/button";
import { MultiLineChart } from "@/components/dashboard/multi-line-chart";
import {
  categoryBreakdown,
  categoryTrend,
  postVolumeTrend,
  publicConcernIndex,
  sentimentSplit,
  socialPosts,
} from "@/lib/data/social";

export const metadata: Metadata = { title: "Social Media Dashboard" };

export default function SocialDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search post, source, category, location..." userRole="Social Analyst" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="Social Media Intelligence"
          title="Social Media Dashboard"
          subtitle="Sentiment, complaints, incident mentions and public concern index for traffic-related public feedback."
          actions={
            <Button>
              <RotateCw />
              Fetch Now
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Dominant Sentiment" value="95.5" unit="%" tone="warning" status="Neutral" delta="dominant sentiment" />
          <KpiCard title="Total Complaints" value="805" tone="accent" delta="traffic-related posts" />
          <KpiCard title="Incident Mentions" value="384" tone="purple" delta="closure · hazard · accident" />
          <KpiCard title="Public Concern Index" value="High" tone="danger" status="Watch" delta="traffic concern spike" />
          <KpiCard title="Traffic Category" value="50.8" unit="%" tone="accent" delta="dominant category" />
          <KpiCard title="Road Closure" value="47.6" unit="%" tone="purple" delta="secondary category" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col gap-3.5">
            <SectionCard title="Filters">
              <Button className="mb-3 w-full"><RotateCw />Fetch Now</Button>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Date Range</span><span>09/11/2021</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Source</span><span>LLM Trafik</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Platform</span><span>All (X · Facebook)</span></div>
              </div>
            </SectionCard>

            <SectionCard title="Category Breakdown">
              <div className="space-y-2.5">
                {categoryBreakdown.map((row) => (
                  <div key={row.label} className="flex items-center gap-2 text-sm">
                    <span className="w-28 shrink-0 text-muted-foreground">{row.label}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full" style={{ width: `${row.percent}%`, background: row.color }} />
                    </div>
                    <b className="w-12 shrink-0 text-right">{row.percent}%</b>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Sentiment Split">
              <div className="space-y-2.5">
                {sentimentSplit.map((row) => (
                  <div key={row.label} className="flex items-center gap-2 text-sm">
                    <span className="w-20 shrink-0 text-muted-foreground">{row.label}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span className="block h-full rounded-full" style={{ width: `${row.percent}%`, background: row.color }} />
                    </div>
                    <b className="w-12 shrink-0 text-right">{row.percent}%</b>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Post Intelligence Queue" action={<StatusBadge tone="accent">50 records</StatusBadge>}>
            <div className="max-h-140 space-y-2 overflow-y-auto pr-1" tabIndex={0}>
              {socialPosts.map((post, i) => (
                <div key={i} className="rounded-md border border-border p-3 text-sm">
                  <div className="mb-1 flex items-baseline gap-2">
                    <b>{post.author}</b>
                    <span className="text-xs text-muted-foreground">{post.handle}</span>
                  </div>
                  <p className="text-sm">{post.body}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{post.time}</span>
                    <div className="flex gap-1.5">
                      {post.tags.map((tag) => (
                        <StatusBadge
                          key={tag}
                          tone={
                            tag === "Negative"
                              ? "danger"
                              : tag === "Neutral"
                                ? "amber"
                                : tag === "Accident"
                                  ? "danger"
                                  : tag === "Road Closure"
                                    ? "purple"
                                    : "accent"
                          }
                        >
                          {tag}
                        </StatusBadge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Post Volume">
            <LineChartCard data={postVolumeTrend} xKey="hour" yKey="count" color="var(--color-accent)" />
          </SectionCard>

          <SectionCard title="Category Trend">
            <MultiLineChart
              data={categoryTrend}
              xKey="hour"
              series={[
                { key: "traffic", label: "Traffic", color: "var(--color-accent)" },
                { key: "closure", label: "Road Closure", color: "var(--color-purple)" },
              ]}
            />
          </SectionCard>

          <SectionCard title="Public Concern Index">
            <div className="space-y-3">
              {publicConcernIndex.map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <b>{row.label}</b>
                    <StatusBadge tone={row.tone}>{row.status}</StatusBadge>
                  </div>
                  <Progress value={row.value} aria-label={row.label} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <DashboardFooter note="Data as of 09/11/2021 11:10 AM ↻" />
      </div>
    </>
  );
}
