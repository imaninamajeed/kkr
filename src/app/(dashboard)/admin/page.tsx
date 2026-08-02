"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { DashboardFooter } from "@/components/dashboard/dashboard-footer";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  accessTrend,
  adminUsers,
  analyticsModules,
  auditActivity,
  rolePermissionMatrix,
  thresholdManagement,
} from "@/lib/data/admin";

export default function AdminDashboardPage() {
  const [modules, setModules] = useState(
    analyticsModules.map((m) => ({ ...m })),
  );

  return (
    <>
      <Topbar searchPlaceholder="Search user, role, module, threshold..." userRole="Administrator" />
      <div className="mx-auto w-full max-w-[1600px] flex-1 p-6">
        <PageHeader
          eyebrow="System Administration"
          title="Admin Area Dashboard"
          subtitle="User access, analytics configuration and threshold management for NITMC platform governance."
          actions={<Button><UserPlus />Add User</Button>}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Active Users" value="128" tone="accent" status="RBAC" delta="role-based access" />
          <KpiCard title="Admin Accounts" value="12" tone="purple" delta="privileged users" />
          <KpiCard title="Analytics Modules" value="15" tone="success" status="Enabled" />
          <KpiCard title="Threshold Rules" value="42" tone="warning" delta="active alert limits" />
          <KpiCard title="Policy Alerts" value="3" tone="danger" status="Review" delta="pending action" />
          <KpiCard title="Audit Health" value="99%" tone="success" delta="logging coverage" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="User Access Management" action={<Button variant="ghost" size="sm">+ Add</Button>}>
            <div className="space-y-2">
              {adminUsers.map((user) => (
                <div key={user.email} className="flex items-center gap-2.5 text-sm">
                  <Avatar className="size-8">
                    <AvatarFallback style={{ background: user.color, color: "white" }}>
                      {user.email.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{user.email}</span>
                    <span className="block truncate text-xs text-muted-foreground">{user.detail}</span>
                  </span>
                  <StatusBadge tone="neutral">{user.role}</StatusBadge>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Analytics Configuration" action={<StatusBadge tone="accent">{modules.filter((m) => m.enabled).length} / {modules.length} Active</StatusBadge>}>
            <div className="space-y-2.5">
              {modules.map((m, i) => (
                <div key={m.title} className="flex items-center justify-between gap-2 rounded-md border border-border p-2.5 text-sm">
                  <span className="min-w-0">
                    <span className="block font-semibold">{m.title}</span>
                    <span className="block text-xs text-muted-foreground">{m.detail}</span>
                  </span>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-xs text-muted-foreground">{m.enabled ? "Enabled" : "Disabled"}</span>
                    <Switch
                      checked={m.enabled}
                      aria-label={`${m.title} ${m.enabled ? "enabled" : "disabled"}`}
                      onCheckedChange={(checked) =>
                        setModules((prev) =>
                          prev.map((row, idx) => (idx === i ? { ...row, enabled: checked } : row)),
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Threshold Management" action={<Button variant="ghost" size="sm">Edit</Button>}>
            <div className="space-y-3">
              {thresholdManagement.map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span>{row.label}</span>
                    <StatusBadge tone={row.tone}>{row.value}</StatusBadge>
                  </div>
                  <Progress value={row.percent} aria-label={row.label} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Role Permission Matrix">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Role</TableHead>
                  <TableHead>Dashboards</TableHead>
                  <TableHead>Configure</TableHead>
                  <TableHead>Approve</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rolePermissionMatrix.map((row) => (
                  <TableRow key={row.role}>
                    <TableCell className="font-semibold">{row.role}</TableCell>
                    <TableCell>{row.dashboards}</TableCell>
                    <TableCell>{row.configure}</TableCell>
                    <TableCell>{row.approve}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Audit Activity" action={<Button variant="ghost" size="sm">View all</Button>}>
            <div className="space-y-2">
              {auditActivity.map((row) => (
                <div key={row.title} className="flex items-center gap-2.5 text-sm">
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{row.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{row.detail}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{row.time}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Access Trend" action={<StatusBadge>This Week</StatusBadge>}>
            <BarChartCard data={accessTrend} xKey="day" yKey="value" color="var(--color-accent)" />
            <p className="mt-2 text-xs text-muted-foreground">Daily dashboard logins · peak Thu 85 sessions</p>
          </SectionCard>
        </div>

        <DashboardFooter note="System admin feed updated 07/12/2021 11:42 AM ↻" />
      </div>
    </>
  );
}
