import React, { useEffect, useRef } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";

export default function AnimatedMarker({ position, icon, duration = 2000 }) {
  const markerRef = useRef(null);
  const map = useMap();

  useEffect(() => {
    if (!markerRef.current || !position) return;

    const marker = markerRef.current;
    const startLatLng = marker.getLatLng();
    const endLatLng = L.latLng(position);
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Linear interpolation
      const lat = startLatLng.lat + (endLatLng.lat - startLatLng.lat) * progress;
      const lng = startLatLng.lng + (endLatLng.lng - startLatLng.lng) * progress;

      marker.setLatLng([lat, lng]);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        marker.setLatLng(endLatLng);
      }
    };

    requestAnimationFrame(animate);
    map.panTo(endLatLng, { animate: true });

  }, [position, duration, map]);

  return <Marker ref={markerRef} position={position} icon={icon} />;
}
