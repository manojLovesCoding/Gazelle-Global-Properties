
"use client";

import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
} from "react-leaflet";

import type { LatLngExpression } from "leaflet";

interface PropertyMapProps {
  latitude: number;
  longitude: number;
  title: string;
  address: string;
}

export default function PropertyMap({
  latitude,
  longitude,
  title,
  address,
}: PropertyMapProps) {
  const position: LatLngExpression = [latitude, longitude];

  return (
    <div className="h-[320px] w-full overflow-hidden rounded-xl border border-[#123C32]/10 md:h-[400px]">
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <CircleMarker
          center={position}
          radius={9}
          pathOptions={{
            color: "#123C32",
            fillColor: "#C6A15B",
            fillOpacity: 1,
            weight: 3,
          }}
        >
          <Popup>
            <div className="min-w-[160px]">
              <p className="font-semibold text-[#123C32]">
                {title}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {address}
              </p>
            </div>
          </Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  );
}
