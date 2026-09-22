import { COIMBATORE_AREAS } from "@/types";

export const AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  Gandhipuram: { lat: 11.0238, lng: 76.9686 },
  "RS Puram": { lat: 11.0186, lng: 76.9558 },
  Peelamedu: { lat: 11.0322, lng: 76.9900 },
  Singanallur: { lat: 11.0080, lng: 77.0200 },
  "Saibaba Colony": { lat: 11.0360, lng: 76.9450 },
  Ganapathy: { lat: 11.0500, lng: 76.9800 },
  Ukkadam: { lat: 10.9850, lng: 76.9500 },
  Podanur: { lat: 10.9650, lng: 76.9800 },
  Sulur: { lat: 11.0600, lng: 77.1300 },
  Vadavalli: { lat: 11.0350, lng: 76.9200 },
  Ramanathapuram: { lat: 11.0050, lng: 76.9800 },
  Kuniyamuthur: { lat: 10.9700, lng: 76.9400 },
  "Race Course": { lat: 11.0080, lng: 76.9500 },
  "Town Hall": { lat: 11.0000, lng: 76.9650 },
  Saravanampatti: { lat: 11.0800, lng: 77.0000 },
};

export function nearestArea(lat: number, lng: number): string | null {
  let minDist = Infinity;
  let closest: string | null = null;

  for (const area of COIMBATORE_AREAS) {
    const coords = AREA_COORDS[area];
    if (!coords) continue;
    const dist = Math.sqrt(
      Math.pow(lat - coords.lat, 2) + Math.pow(lng - coords.lng, 2)
    );
    if (dist < minDist) {
      minDist = dist;
      closest = area;
    }
  }

  return closest;
}
