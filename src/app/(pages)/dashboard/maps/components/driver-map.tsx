import L from 'leaflet';
import { useEffect } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { prefersReducedMotion } from '@/utils/prefersReducedMotion';

const ZOOM = 13;
const PIN_SIZE = 36;
const PIN = L.divIcon({
  className: '',
  iconSize: [PIN_SIZE, PIN_SIZE],
  iconAnchor: [PIN_SIZE / 2, PIN_SIZE],
  popupAnchor: [0, -PIN_SIZE],
  html: `<svg viewBox="0 0 24 24" width="${PIN_SIZE}" height="${PIN_SIZE}" fill="var(--color-brand)" stroke="white" stroke-width="1.5"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3" fill="white"/></svg>`,
});

interface DriverMapProps {
  latitude: number;
  longitude: number;
  label: string;
}

function MoveTo({ latitude, longitude }: Omit<DriverMapProps, 'label'>) {
  const map = useMap();

  useEffect(() => {
    if (prefersReducedMotion()) {
      map.setView([latitude, longitude], ZOOM);
    } else {
      map.flyTo([latitude, longitude], ZOOM, { duration: 1.2 });
    }
  }, [map, latitude, longitude]);

  return null;
}

export default function DriverMap({
  latitude,
  longitude,
  label,
}: DriverMapProps) {
  return (
    <MapContainer center={[latitude, longitude]} zoom={ZOOM}>
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {/* Leaflet only reads the title once, so each driver gets a new marker. */}
      <Marker
        key={label}
        position={[latitude, longitude]}
        icon={PIN}
        title={label}
      >
        <Popup>{label}</Popup>
      </Marker>
      <MoveTo latitude={latitude} longitude={longitude} />
    </MapContainer>
  );
}
