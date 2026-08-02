import type { Metadata } from "next";
import { Settings, Upload } from "lucide-react";
import { Topbar } from "@/components/topbar";
import { PageHeader } from "@/components/page-header";
import { DashboardFilters } from "@/components/dashboard-filters";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { SectionCard } from "@/components/dashboard/section-card";
import { MapCard } from "@/components/dashboard/map-card";
import { DeviceList } from "@/components/dashboard/device-list";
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
import { StackedBarChart } from "@/components/dashboard/stacked-bar-chart";
import {
  sensorDataTable,
  tdcCenter,
  tdcDeviceInfo,
  tdcDeviceList,
  tdcDevices,
  tdcLosBreakdown,
  tdcPins,
  tdcRanges,
  tdcTodayStatistic,
  tdcVolumeByInterval,
  vehicleClassReference,
} from "@/lib/data/tdc";

export const metadata: Metadata = { title: "TDC Dashboard" };

export default function TdcDashboardPage() {
  return (
    <>
      <Topbar searchPlaceholder="Search device, location, class, LOS..." userRole="Data Operator" />
      <div className="mx-auto w-full max-w-[1680px] flex-1 p-6">
        <PageHeader
          eyebrow="Traffic Data Collector"
          title="TDC Dashboard"
          subtitle="Device-level volume, speed, density, vehicle classification and Level of Service monitoring."
          actions={<DashboardFilters zoneLabel="Device" zoneOptions={tdcDevices} rangeOptions={tdcRanges} />}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-6">
          <KpiCard title="Total Volume" value="82,430" tone="accent" status="Today" delta="vehicles counted" />
          <KpiCard title="Average Speed" value="46" unit="km/h" tone="success" delta="sensor-level average" />
          <KpiCard title="Density" value="High" tone="warning" delta="traffic concentration" />
          <KpiCard title="Classification" value="6" tone="purple" delta="vehicle classes" />
          <KpiCard title="Level of Service" value="B-C" tone="success" delta="dominant LOS" />
          <KpiCard title="Device Health" value="96%" tone="success" status="Normal" delta="active feeds" />
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-3.5">
            <SectionCard title="TDC Devices" action={<StatusBadge tone="accent">344 devices</StatusBadge>}>
              <DeviceList
                rows={tdcDeviceList}
                selectedId="SRT_VIDS_005"
                icon={<Settings className="size-4 shrink-0 text-muted-foreground" />}
              />
            </SectionCard>

            <SectionCard title="Device Info">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <b className="block text-xs text-muted-foreground">Device</b>
                  <span className="truncate">{tdcDeviceInfo.device}</span>
                </div>
                <div>
                  <b className="block text-xs text-muted-foreground">Status</b>
                  <span className="font-semibold text-success">{tdcDeviceInfo.status}</span>
                </div>
                <div>
                  <b className="block text-xs text-muted-foreground">Location</b>
                  <span>{tdcDeviceInfo.location}</span>
                </div>
                <div>
                  <b className="block text-xs text-muted-foreground">Speed</b>
                  <span>{tdcDeviceInfo.speed}</span>
                </div>
              </div>
            </SectionCard>
          </div>

          <SectionCard title="TDC Device Map" contentClassName="p-0">
            <MapCard center={tdcCenter} zoom={13} pins={tdcPins} className="h-105" />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <SectionCard title="Today Statistic">
            <div className="grid grid-cols-2 gap-3 text-sm">
              {tdcTodayStatistic.map((row) => (
                <div key={row.label}>
                  <b className="block text-xs text-muted-foreground">{row.label}</b>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 mb-2 text-sm font-bold">LOS Breakdown</div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {tdcLosBreakdown.map((row) => (
                <div
                  key={row.grade}
                  className="rounded-md border border-border p-2 text-center"
                >
                  <div className="text-xs font-bold text-muted-foreground">{row.grade}</div>
                  <div className="text-sm font-extrabold">{row.count}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Volume by Time Interval" action={<StatusBadge>Last 31 days</StatusBadge>}>
            <StackedBarChart
              data={tdcVolumeByInterval}
              xKey="date"
              series={[
                { key: "class1", label: "Class 1", color: "var(--color-chart-1)" },
                { key: "class2", label: "Class 2", color: "var(--color-chart-2)" },
                { key: "class3", label: "Class 3", color: "var(--color-chart-3)" },
              ]}
            />
          </SectionCard>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
          <SectionCard title="Vehicle Classification Reference">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Vehicle Type</TableHead>
                  <TableHead>Length</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vehicleClassReference.map((row) => (
                  <TableRow key={row.chip}>
                    <TableCell>
                      <span
                        className="inline-flex size-6 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ background: row.color }}
                      >
                        {row.chip}
                      </span>
                    </TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell>{row.length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="Sensor-Level Data Table">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>Volume</TableHead>
                  <TableHead>Speed</TableHead>
                  <TableHead>Density</TableHead>
                  <TableHead>LOS</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sensorDataTable.map((row) => (
                  <TableRow key={row.device}>
                    <TableCell>{row.device}</TableCell>
                    <TableCell>{row.volume}</TableCell>
                    <TableCell>{row.speed}</TableCell>
                    <TableCell>{row.density}</TableCell>
                    <TableCell><StatusBadge tone={row.tone}>{row.los}</StatusBadge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </SectionCard>

          <SectionCard title="On-Demand Traffic Analysis">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><b className="block text-xs text-muted-foreground">Traffic Statistic File</b><span>CSV / XLSX</span></div>
              <div><b className="block text-xs text-muted-foreground">Vehicle File</b><span>Classification source</span></div>
              <div><b className="block text-xs text-muted-foreground">Video File</b><span>Optional footage</span></div>
              <div><b className="block text-xs text-muted-foreground">CCTV</b><span>Linked camera ID</span></div>
            </div>
            <Button className="mt-4 w-full">
              <Upload />
              Create New Analysis
            </Button>
          </SectionCard>
        </div>

        <DashboardFooter note="Data as of 10/06/2026 11:30 AM ↻" />
      </div>
    </>
  );
}
