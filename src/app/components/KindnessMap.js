"use client";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Emoji variasi untuk marker
const emojis = ["🌱", "💌", "🌟", "🤝", "💖"];
const markerIcon = (emoji) =>
  L.divIcon({
    className: "custom-marker",
    html: emoji,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });

// Tile layers
const tileLayers = {
  Light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  Dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  Watercolor:
    "https://stamen-tiles.a.ssl.fastly.net/watercolor/{z}/{x}/{y}.jpg",
  Satellite:
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
};

// Tombol locate user
function LocateButton() {
  const map = useMap();
  const handleLocate = () => {
    map.locate({ setView: true, maxZoom: 13 });
    map.on("locationfound", (e) => {
      L.marker(e.latlng, { icon: markerIcon("📍") })
        .addTo(map)
        .bindPopup("Kamu di sini 🎯")
        .openPopup();
    });
  };

  return (
    <button
      onClick={handleLocate}
      className="absolute bottom-24 right-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-3 rounded-full shadow-lg hover:scale-105 transform transition z-[1000]"
    >
      🎯
    </button>
  );
}

export default function KindnessMap() {
  const [activeLayer, setActiveLayer] = useState("Light");
  const [messages, setMessages] = useState([
    { text: "Halo dari Jakarta! ✨", lat: -6.2, lng: 106.8, date: Date.now() },
    { text: "Semangat dari Surabaya! 💪", lat: -7.25, lng: 112.75, date: Date.now() },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Fungsi simpan pesan dengan lokasi user
  const handleSaveMessage = () => {
    if (!newMessage.trim()) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setMessages([
          ...messages,
          {
            text: newMessage,
            lat: latitude,
            lng: longitude,
            date: Date.now(),
          },
        ]);
        setNewMessage("");
        setShowModal(false);
      },
      () => {
        // fallback kalau gagal ambil lokasi
        setMessages([
          ...messages,
          {
            text: newMessage,
            lat: -6.2,
            lng: 106.8,
            date: Date.now(),
          },
        ]);
        setNewMessage("");
        setShowModal(false);
      }
    );
  };

  return (
    <div className="relative w-full h-screen">
      {/* Map */}
      <MapContainer center={[-2, 118]} zoom={5} className="w-full h-full">
        <TileLayer url={tileLayers[activeLayer]} />
        {messages.map((msg, i) => (
          <Marker
            key={i}
            position={[msg.lat, msg.lng]}
            icon={markerIcon(emojis[i % emojis.length])}
          >
            <Popup>
              <div className="text-center p-2">
                <h3 className="font-semibold text-pink-600">💌 Pesan Kebaikan</h3>
                <p className="text-gray-700 italic">"{msg.text}"</p>
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(msg.date).toLocaleString()}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
        <LocateButton />
      </MapContainer>

      {/* Switcher Tema Map */}
      <div className="absolute top-4 left-4 bg-white/90 rounded-xl shadow p-2 z-[1000] flex gap-2">
        {Object.keys(tileLayers).map((layer) => (
          <button
            key={layer}
            className={`px-4 py-1 rounded-full text-sm font-medium transition ${
              activeLayer === layer
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
            onClick={() => setActiveLayer(layer)}
          >
            {layer}
          </button>
        ))}
      </div>

      {/* Tombol Tambah Pesan */}
      <button
        onClick={() => setShowModal(true)}
        className="absolute bottom-4 right-4 bg-gradient-to-r from-pink-500 to-red-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-105 transform transition z-[1000]"
      >
        ➕ Tambah Pesan
      </button>

      {/* Modal Tambah Pesan */}
      {showModal && (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[2000]">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-96 animate-fadeIn">
            <h2 className="text-xl font-bold mb-4 text-pink-600">
              ✨ Tambah Pesan Kebaikan
            </h2>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Tulis pesanmu..."
              className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Batal
              </button>
              <button
                onClick={handleSaveMessage}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:opacity-90"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
