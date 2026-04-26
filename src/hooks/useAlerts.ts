import { useState, useEffect } from 'react';
import { fetchAlerts, createAlert, verifyAlertApi, resolveAlertApi } from '../services/api';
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

  const reportAlert = async (alert: Omit<Alert, 'id' | 'createdAt' | 'verifications' | 'resolvedCount' | 'status'>) => {
    const newAlert = await createAlert(alert);
    setAlerts(prev => [...prev, newAlert]);
  };

  const verifyAlert = async (id: string) => {
    const alert = alerts.find(a => a.id === id);
    if (alert?.isVerifiedByUser) return;

    await verifyAlertApi(id);
    setAlerts(prev => prev.map(a => 
      a.id === id 
        ? { ...a, verifications: a.verifications + 1, isVerifiedByUser: true } 
        : a
    ));
  };

  const resolveAlert = async (id: string) => {
    const alert = alerts.find(a => a.id === id);
    if (alert?.isResolvedByUser) return;

    await resolveAlertApi(id);
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        const newCount = a.resolvedCount + 1;
        return { 
          ...a, 
          resolvedCount: newCount, 
          isResolvedByUser: true,
          status: newCount >= 3 ? 'resolved' : a.status
        };
      }
      return a;
    }));
  };

  return { alerts, loading, reportAlert, verifyAlert, resolveAlert };
}
