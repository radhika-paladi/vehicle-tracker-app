import React, { useEffect, useRef, useState } from "react";
import AnimatedMarker from "./AnimatedMarker";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const INITIAL_CENTER = [17.385044, 78.486671];

export default function VehicleMap() {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  // Load route data
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch("/dummy-route.json");
        const data = await res.json();
        setRouteData(
          data.map((p) => ({
            lat: p.latitude,
            lng: p.longitude,
            timestamp: p.timestamp,
          }))
        );
      } catch (err) {
        console.error("Failed to load route data:", err);
      }
    };
    loadData();
  }, []);

  // Simulation logic
  useEffect(() => {
    if (isPlaying && routeData.length > 0 && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 2000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex, routeData]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const reset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const current = routeData[currentIndex] || routeData[0];
  const fullRoute = routeData.map((p) => [p.lat, p.lng]);
  const traveled = routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng]);

  const carIcon = L.divIcon({
    className: "text-2xl",
    html: '<span class="text-red-600">🚗</span>',
    iconSize: [24, 24],
  });

  return (
    <div className="h-screen w-full relative">
      <MapContainer center={INITIAL_CENTER} zoom={16} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {routeData.length > 0 && (
          <>
            <Polyline positions={fullRoute} pathOptions={{ color: "gray", weight: 3, opacity: 0.5 }} />
            <Polyline positions={traveled} pathOptions={{ color: "red", weight: 5, opacity: 0.8 }} />
           <AnimatedMarker position={[current?.lat, current?.lng]} icon={carIcon} duration={2000} />

          </>
        )}
      </MapContainer>

      {/* Controls */}
      <div className="absolute top-4 right-4 bg-white shadow-lg p-4 rounded-lg w-64">
        <h2 className="text-lg font-bold mb-2">Vehicle Status</h2>
        {current && (
          <>
            <p className="text-sm">Lat: {current.lat.toFixed(6)}</p>
            <p className="text-sm">Lng: {current.lng.toFixed(6)}</p>
            <p className="text-sm">
              Time: {current.timestamp ? new Date(current.timestamp).toLocaleTimeString() : "N/A"}
            </p>
          </>
        )}
        <div className="mt-3 flex gap-2">
          <button
            onClick={togglePlay}
            className={`flex-1 py-1 text-white font-semibold rounded-lg ${
              isPlaying ? "bg-red-500" : "bg-green-500"
            }`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            onClick={reset}
            className="flex-1 py-1 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
