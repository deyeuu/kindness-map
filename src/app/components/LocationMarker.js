"use client";
import { useMapEvents } from "react-leaflet";

export default function LocationMarker({ onClick }) {
  useMapEvents({
    click(e) {
      onClick(e.latlng);
    },
  });

  return null;
}
