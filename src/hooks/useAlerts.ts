import { useState, useEffect } from 'react';
import { fetchAlerts, createAlert, verifyAlertApi } from '../services/api';
import { Alert } from '../types/alert';

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchAlerts().then(data => {
      setAlerts(data);
      setLoading(false);
    });
  }, []);

  const reportAlert = async (alert: Omit<Alert, 'id' | 'createdAt' | 'verifications'>) => {
    const newAlert = await createAlert(alert);
    setAlerts(prev => [...prev, newAlert]);
  };

  const verifyAlert = async (id: string) => {
    // Check if already verified in this session to prevent spam
    const alert = alerts.find(a => a.id === id);
    if (alert?.isVerifiedByUser) return;

    await verifyAlertApi(id);
    setAlerts(prev => prev.map(a => 
      a.id === id 
        ? { ...a, verifications: a.verifications + 1, isVerifiedByUser: true } 
        : a
    ));
  };

  return { alerts, loading, reportAlert, verifyAlert };
}
