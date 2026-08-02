"use client";

import { useEffect, useState } from "react";
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  Map,
  useApiLoadingStatus,
  useMap,
} from "@vis.gl/react-google-maps";
import { Crosshair, MapIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toneBarClasses, type Tone } from "@/components/dashboard/status-badge";

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

export type MapPin = {
  id: string;
  position: { lat: number; lng: number };
  label: string;
  tone: Tone;
  tooltip?: string;
};

function TrafficLayerControl({ enabled }: { enabled: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !enabled) return;
    const layer = new google.maps.TrafficLayer();
    layer.setMap(map);
    return () => layer.setMap(null);
  }, [map, enabled]);

  return null;
}

function MapStatusOverlay() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.LOADING) {
    return (
      <div className="absolute inset-0 z-20 flex items-center justify-center bg-muted/40 text-sm text-muted-foreground">
        Loading map…
      </div>
    );
  }

  if (status === APILoadingStatus.FAILED) {
    return (
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-muted/60 p-4 text-center text-sm text-muted-foreground">
        <MapIcon className="size-6" />
        <p>Google Maps failed to load. Check the API key, billing and network access.</p>
      </div>
    );
  }

  return null;
}

function RecenterControl({ center, zoom }: { center: { lat: number; lng: number }; zoom: number }) {
  const map = useMap();
  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      className="absolute top-3 right-3 z-10 size-8 shadow-md"
      aria-label="Center map"
      onClick={() => map?.panTo(center) ?? map?.setZoom(zoom)}
    >
      <Crosshair className="size-4" />
    </Button>
  );
}

export function MapCard({
  center,
  zoom = 13,
  pins = [],
  className,
  showTrafficToggle = true,
}: {
  center: { lat: number; lng: number };
  zoom?: number;
  pins?: MapPin[];
  className?: string;
  showTrafficToggle?: boolean;
}) {
  const [mapType, setMapType] = useState<"roadmap" | "hybrid">("roadmap");
  const [trafficOn, setTrafficOn] = useState(false);

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div
        className={cn(
          "flex h-80 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/40 text-center text-sm text-muted-foreground",
          className,
        )}
      >
        <MapIcon className="size-6" />
        <p className="max-w-55">
          Set <code className="font-mono text-xs">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to
          show the live map.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative h-80 overflow-hidden rounded-lg", className)}>
      <div className="absolute top-3 left-3 z-10 flex gap-1 rounded-md bg-card p-1 shadow-md ring-1 ring-foreground/10">
        <Button
          type="button"
          size="sm"
          variant={mapType === "roadmap" ? "default" : "ghost"}
          className="h-7 px-2 text-xs"
          onClick={() => setMapType("roadmap")}
        >
          Map
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mapType === "hybrid" ? "default" : "ghost"}
          className="h-7 px-2 text-xs"
          onClick={() => setMapType("hybrid")}
        >
          Satellite
        </Button>
        {showTrafficToggle ? (
          <Button
            type="button"
            size="sm"
            variant={trafficOn ? "default" : "ghost"}
            className="h-7 px-2 text-xs"
            onClick={() => setTrafficOn((value) => !value)}
          >
            Traffic
          </Button>
        ) : null}
      </div>

      <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
        <MapStatusOverlay />
        <Map
          defaultCenter={center}
          defaultZoom={zoom}
          mapTypeId={mapType}
          gestureHandling="greedy"
          disableDefaultUI
          className="h-full w-full"
        >
          <TrafficLayerControl enabled={trafficOn} />
          <RecenterControl center={center} zoom={zoom} />
          {pins.map((pin) => (
            <AdvancedMarker key={pin.id} position={pin.position} title={pin.tooltip ?? pin.label}>
              <div
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-md ring-2 ring-white",
                  toneBarClasses[pin.tone],
                )}
              >
                {pin.label}
              </div>
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>
    </div>
  );
}
