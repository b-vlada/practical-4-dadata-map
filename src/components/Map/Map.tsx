import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import styles from './Map.module.css';

interface MapProps {
  center: [number, number];
  address: string;
}

const MapComponent: React.FC<MapProps> = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    if (center[0] !== 0 && center[1] !== 0) {
      map.setView(center, 16);
    }
  }, [center, map]);

  return null;
};

export const Map: React.FC<MapProps> = ({ center, address }) => {
  const [markerPosition, setMarkerPosition] = useState<[number, number]>(center);

  useEffect(() => {
    if (center[0] !== 0 && center[1] !== 0) {
      setMarkerPosition(center);
    }
  }, [center]);

  const defaultIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  return (
    <div>
      {address && (
        <div className={styles.addressInfo}>
          <p className={styles.addressText}>📍 {address}</p>
        </div>
      )}
      <div className={styles.mapContainer}>
        <MapContainer
          center={center}
          zoom={16}
          className={styles.map}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          {markerPosition[0] !== 0 && markerPosition[1] !== 0 && (
            <Marker position={markerPosition} icon={defaultIcon}>
              <Popup>{address || 'Выбранная точка'}</Popup>
            </Marker>
          )}
          <MapComponent center={center} address={address} />
        </MapContainer>
      </div>
    </div>
  );
};