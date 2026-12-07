'use client';

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useRef } from 'react';
import { mapConfig } from '@/config/map';

type AreaMapCanvasProps = {
  lat: number;
  lng: number;
  className?: string;
};

/** Radius of the area drawn around the home, in metres: wide enough not to give it away. */
const areaRadius = 600;

/** The Leaflet map itself (browser only): tiles and a soft circle, no pin. */
export default function AreaMapCanvas({ lat, lng, className }: AreaMapCanvasProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const map = L.map(element, { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer(mapConfig.tileUrl, {
      attribution: mapConfig.attribution,
      maxZoom: mapConfig.maxZoom,
    }).addTo(map);
    // Colours from the brand tokens, so the circle follows brand.config.
    const accent = getComputedStyle(element).getPropertyValue('--color-accent').trim();
    L.circle([lat, lng], {
      radius: areaRadius,
      color: accent,
      weight: 1,
      fillColor: accent,
      fillOpacity: 0.12,
      interactive: false,
    }).addTo(map);
    // From the point itself: a layer can't measure itself before the map has a view.
    map.fitBounds(L.latLng(lat, lng).toBounds(areaRadius * 2), { padding: [32, 32], maxZoom: 15 });
    return () => {
      map.remove();
    };
  }, [lat, lng]);

  // Leaflet lays out left to right whatever the page direction.
  return <div ref={elementRef} dir="ltr" className={className} />;
}
