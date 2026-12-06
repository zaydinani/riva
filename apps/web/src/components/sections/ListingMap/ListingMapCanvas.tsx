'use client';

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useRef } from 'react';
import { mapConfig } from '@/config/map';
import styles from './ListingMap.module.scss';
import type { MapListing } from './types';

type ListingMapCanvasProps = {
  listings: MapListing[];
  selectedId?: string;
  onSelect: (id: string) => void;
  className?: string;
};

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
}

/** The Leaflet map itself (browser only). Pins are keyboard buttons named after their home. */
export default function ListingMapCanvas({
  listings,
  selectedId,
  onSelect,
  className,
}: ListingMapCanvasProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef(new Map<string, L.Marker>());
  const onSelectRef = useRef(onSelect);
  // Pins keep their click handler; it always calls the latest `onSelect`.
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Map and pins: rebuilt when the list of homes changes.
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const map = L.map(element, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });
    mapRef.current = map;
    L.tileLayer(mapConfig.tileUrl, {
      attribution: mapConfig.attribution,
      maxZoom: mapConfig.maxZoom,
    }).addTo(map);

    const markers = markersRef.current;
    for (const listing of listings) {
      const marker = L.marker([listing.lat, listing.lng], {
        icon: L.divIcon({
          className: styles.listingMapPin,
          html: `<span>${escapeHtml(listing.shortPrice)}</span>`,
          // null = sized by CSS (Leaflet would force 12 × 12 px otherwise).
          iconSize: null as unknown as L.PointExpression,
        }),
        keyboard: true,
        title: '',
        riseOnHover: true,
      }).addTo(map);
      marker.on('click', () => onSelectRef.current(listing.id));
      const pin = marker.getElement();
      if (pin) {
        pin.setAttribute('role', 'button');
        pin.setAttribute('aria-label', `${listing.title}, ${listing.place}, ${listing.price}`);
        pin.removeAttribute('title');
        if (listing.underOffer) pin.classList.add(styles.listingMapPinOffer ?? '');
      }
      markers.set(listing.id, marker);
    }

    const points = listings.map((listing) => L.latLng(listing.lat, listing.lng));
    if (points.length) map.fitBounds(L.latLngBounds(points), { padding: [56, 56], maxZoom: 14 });
    else map.fitBounds(mapConfig.bounds);

    return () => {
      markers.clear();
      map.remove();
      mapRef.current = null;
    };
  }, [listings]);

  // Selection: highlight the pin and bring it into view.
  useEffect(() => {
    for (const [id, marker] of markersRef.current) {
      const pin = marker.getElement();
      const isOn = id === selectedId;
      pin?.classList.toggle(styles.listingMapPinIsOn ?? '', isOn);
      pin?.setAttribute('aria-pressed', String(isOn));
      marker.setZIndexOffset(isOn ? 1000 : 0);
      if (isOn && mapRef.current && !mapRef.current.getBounds().contains(marker.getLatLng())) {
        mapRef.current.panTo(marker.getLatLng());
      }
    }
  }, [selectedId, listings]);

  // Leaflet lays out left to right whatever the page direction.
  return <div ref={elementRef} dir="ltr" className={className} />;
}
