import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useAlerts } from '../../hooks/useAlerts';
import { useSettings } from '../../context/SettingsContext';
import L from 'leaflet';
import { useEffect } from 'react';

// Custom icons based on type
const getIcon = (type) => {
  const colors = {
    ruido: '#6366f1',
    basura: '#10b981',
    peligro: '#ef4444',
    robo: '#f59e0b'
  };
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="
        background-color: ${colors[type] || '#6366f1'};
        width: 14px;
        height: 14px;
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 0 15px ${colors[type] || '#6366f1'};
        animation: marker-pulse 2s infinite;
      "></div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};

function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 14, { duration: 2 });
  }, [center, map]);
  return null;
}

function HeatLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    // Reference the global L which has the heatLayer plugin from the script tag
    const leafletGlobal = window.L;
    if (!leafletGlobal || !leafletGlobal.heatLayer) return;
    
    const heat = leafletGlobal.heatLayer(points, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
      gradient: { 0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1: 'red' }
    }).addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map, points]);

  return null;
}

const MAP_TILES = {
  dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  streets: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
};

export default function MapView({ center }) {
  const { alerts } = useAlerts();
  const { mapStyle, showHeatmap } = useSettings();

  // Prepare points for heatmap [lat, lng, intensity]
  const heatPoints = alerts.map(a => [
    a.lat, 
    a.lng, 
    (a.verifications || 0) + 1 // Intensity based on verifications
  ]);

  return (
    <MapContainer 
      center={center} 
      zoom={14} 
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors &copy; CARTO'
        url={MAP_TILES[mapStyle]}
      />
      <ChangeView center={center} />
      
      {showHeatmap && <HeatLayer points={heatPoints} />}
      
      {!showHeatmap && alerts.map(alert => (
        <Marker 
          key={alert.id} 
          position={[alert.lat, alert.lng]}
          icon={getIcon(alert.type)}
        >
          <Popup className="glass-popup">
            <div className="popup-content">
              <span className={`badge badge-${alert.type}`}>
                {alert.type.toUpperCase()}
              </span>
              <p className="popup-desc">{alert.description}</p>
              {alert.media && alert.media.length > 0 && (
                <div className="popup-media-hint">
                  📎 {alert.media.length} Archivos adjuntos
                </div>
              )}
              <div className="popup-meta">
                <span>Por: {alert.reporter}</span>
                <span>{new Date(alert.createdAt).toLocaleTimeString()}</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      <style>{`
        .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 10px; font-weight: 700; margin-bottom: 8px; }
        .badge-ruido { background: #6366f1; color: white; }
        .badge-basura { background: #10b981; color: white; }
        .badge-peligro { background: #ef4444; color: white; }
        .badge-robo { background: #f59e0b; color: white; }
        
        .popup-content { padding: 5px; min-width: 150px; }
        .popup-desc { margin: 0 0 8px 0; font-size: 14px; color: var(--text-main); font-weight: 500; }
        .popup-meta { display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); }
        .popup-media-hint { font-size: 10px; color: var(--primary); margin-bottom: 8px; font-weight: 700; }
        
        @keyframes marker-pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0px currentColor; }
          70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(255,255,255,0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0px rgba(255,255,255,0); }
        }
      `}</style>
    </MapContainer>
  );
}
