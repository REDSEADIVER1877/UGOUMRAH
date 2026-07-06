import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface MapPlaceholderProps {
  label?: string;
  className?: string;
}

/**
 * Stand-in for a future Mapbox integration (hotel locations, transfer
 * routes, ziyarat maps). No `mapbox-gl` dependency is installed yet — this
 * keeps the layout slot reserved without wiring a real API key/backend.
 */
export function MapPlaceholder({ label = "Map view coming soon", className }: MapPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[240px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/50 text-muted-foreground",
        className,
      )}
    >
      <MapPin className="h-6 w-6" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
