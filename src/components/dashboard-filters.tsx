"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function DashboardFilters({
  title = "Dashboard Filters",
  zoneLabel = "Zone",
  zoneOptions,
  rangeLabel = "Time Range",
  rangeOptions,
}: {
  title?: string;
  zoneLabel?: string;
  zoneOptions: string[];
  rangeLabel?: string;
  rangeOptions: string[];
}) {
  const [severity, setSeverity] = useState<string[]>(["all"]);
  const [draftZone, setDraftZone] = useState(zoneOptions[0]);
  const [draftRange, setDraftRange] = useState(rangeOptions[0]);

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="default" size="sm" />}>
        <Filter />
        Filters
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 p-0">
        <div className="flex items-center justify-between border-b border-border px-3 py-2">
          <span className="text-sm font-semibold">{title}</span>
          <span className="text-xs font-semibold text-muted-foreground">
            Local preview
          </span>
        </div>
        <div className="space-y-3 p-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">{zoneLabel}</Label>
            <Select
              value={draftZone}
              onValueChange={(value) => value && setDraftZone(value)}
            >
              <SelectTrigger className="w-full" aria-label={zoneLabel}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {zoneOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">{rangeLabel}</Label>
            <Select
              value={draftRange}
              onValueChange={(value) => value && setDraftRange(value)}
            >
              <SelectTrigger className="w-full" aria-label={rangeLabel}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {rangeOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Severity</Label>
            <ToggleGroup
              value={severity}
              onValueChange={setSeverity}
              className="w-full"
              variant="outline"
            >
              <ToggleGroupItem value="all" className="flex-1 text-xs">
                All
              </ToggleGroupItem>
              <ToggleGroupItem value="warning" className="flex-1 text-xs">
                Moderate
              </ToggleGroupItem>
              <ToggleGroupItem value="danger" className="flex-1 text-xs">
                High
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-border p-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setDraftZone(zoneOptions[0]);
              setDraftRange(rangeOptions[0]);
              setSeverity(["all"]);
            }}
          >
            Reset
          </Button>
          <Button size="sm">Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
