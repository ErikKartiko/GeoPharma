"use client";

import { useMemo } from "react";
import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import type { EduLocation } from "@/types";
import { LocationPopup } from "./LocationPopup";

interface MapMarkerProps {
  location: EduLocation;
  completed: boolean;
}

export function MapMarker({ location, completed }: MapMarkerProps) {
  const icon = useMemo(
    () =>
      L.divIcon({
        className: "gp-marker",
        html: `<div class="gp-pin ${completed ? "gp-pin--done" : "gp-pin--todo"}" style="--c:${location.color}"><div class="gp-pin__body" aria-hidden="true">${location.emoji}</div>${
          completed ? '<span class="gp-pin__check" aria-hidden="true">✓</span>' : ""
        }</div>`,
        iconSize: [40, 48],
        iconAnchor: [20, 48],
        popupAnchor: [0, -46],
      }),
    [location.color, location.emoji, completed],
  );

  return (
    <Marker
      position={[location.lat, location.lng]}
      icon={icon}
      title={`${location.name} (titik simulasi)`}
      alt={location.name}
    >
      <Popup minWidth={270} maxWidth={270} closeButton>
        <LocationPopup location={location} completed={completed} />
      </Popup>
    </Marker>
  );
}
