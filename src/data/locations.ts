import geojson from "./locations.geo.json";
import type { EduLocation, LocationCollection, LocationId } from "@/types";

const collection = geojson as unknown as LocationCollection;

export const MAP_CENTER: [number, number] = [-8.185, 113.673];
export const MAP_ZOOM = 13;

export const locations: EduLocation[] = collection.features.map((feature) => ({
  ...feature.properties,
  lng: feature.geometry.coordinates[0],
  lat: feature.geometry.coordinates[1],
}));

export function getLocation(id: string): EduLocation | undefined {
  return locations.find((l) => l.id === id);
}

export const LOCATION_IDS: LocationId[] = locations.map((l) => l.id);
