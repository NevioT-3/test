import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Station } from '../types';

const defaultIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapViewProps {
  stations: Station[];
}

function MapView({ stations }: MapViewProps) {
  const center = useMemo<[number, number]>(() => {
    if (stations.length === 0) return [45.07, 7.69];
    const avgLat = stations.reduce((sum, station) => sum + station.latitude, 0) / stations.length;
    const avgLng = stations.reduce((sum, station) => sum + station.longitude, 0) / stations.length;
    return [avgLat, avgLng];
  }, [stations]);

  return (
    <MapContainer center={center} zoom={8} style={{ minHeight: '420px', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {stations.map((station) => (
        <Marker key={station.id} position={[station.latitude, station.longitude]} icon={defaultIcon}>
          <Popup>
            <strong>{station.name}</strong>
            <div>{station.address}</div>
            <div>{station.city}, {station.province}</div>
            <div>
              {Object.entries(station.latestPrices).map(([fuel, price]) => (
                <div key={fuel}>{fuel}: {price?.price ? `${price.price.toFixed(3)} €/L` : 'N/A'}</div>
              ))}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
