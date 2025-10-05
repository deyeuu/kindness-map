"use client";
import { useEffect } from "react";
import { useMapEvents } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

export default function UserLocation() {
  const map = useMapEvents({
    locationfound(e) {
      L.marker(e.latlng, { icon: markerIcon })
        .addTo(map)
        .bindPopup("Kamu di sini 📍")
        .openPopup();
    },
  });

  useEffect(() => {
    map.locate({ setView: true, maxZoom: 13 });
  }, [map]);

  return null;
}
