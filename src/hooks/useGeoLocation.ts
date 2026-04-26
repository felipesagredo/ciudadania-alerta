import { useState, useEffect } from 'react';

const DEFAULT_LOCATION = { lat: -33.4489, lng: -70.6693 }; // Santiago, Chile

export function useGeoLocation() {
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocalización no soportada por el navegador.');
      setPosition(DEFAULT_LOCATION);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ 
          lat: pos.coords.latitude, 
          lng: pos.coords.longitude 
        });
      },
      (err) => {
        console.warn("Geolocation error:", err.message);
        setError("No pudimos obtener tu ubicación exacta. Mostrando zona central.");
        setPosition(DEFAULT_LOCATION);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  }, []);

  return { position, error };
}
