import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { GeoLocation } from '../types';

// Fix for Leaflet icons
const iconPerson = new L.DivIcon({
  className: 'custom-icon',
  html: `<div class="w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold">Eu</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

const iconTarget = new L.DivIcon({
  className: 'custom-icon',
  html: `<div class="w-10 h-10 bg-yellow-400 rounded-full border-4 border-red-600 shadow-xl flex items-center justify-center text-red-600 font-black text-sm">CH</div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

interface MapViewProps {
  myLocation: GeoLocation | null;
  targetLocation: GeoLocation | null;
}

// Component to recenter map when location changes
const RecenterMap: React.FC<{ center: GeoLocation }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([center.lat, center.lng], map.getZoom());
  }, [center, map]);
  return null;
};

export const MapView: React.FC<MapViewProps> = ({ myLocation, targetLocation }) => {
  if (!myLocation) return <div className="h-full w-full bg-gray-200 animate-pulse flex items-center justify-center text-gray-500">Buscando satélites...</div>;

  const center = myLocation;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border-4 border-yellow-400 shadow-2xl relative isolate z-0">
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={15}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <Marker position={[myLocation.lat, myLocation.lng]} icon={iconPerson}>
          <Popup>Você está aqui!</Popup>
        </Marker>

        {targetLocation && (
          <Marker position={[targetLocation.lat, targetLocation.lng]} icon={iconTarget}>
            <Popup>Siga-me os bons!</Popup>
          </Marker>
        )}

        <RecenterMap center={myLocation} />
      </MapContainer>
    </div>
  );
};