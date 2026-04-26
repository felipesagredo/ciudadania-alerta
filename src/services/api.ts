import { Alert } from '../types/alert';

// Simulación de API REST con datos iniciales
let alerts: Alert[] = [
  {
    id: '1',
    type: 'ruido',
    description: 'Música a alto volumen en plena madrugada.',
    lat: -33.4489,
    lng: -70.6693,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    reporter: 'VecinoAnonimo',
    verifications: 5,
    resolvedCount: 0,
    status: 'active'
  },
  {
    id: '2',
    type: 'basura',
    description: 'Microbasural formado en la esquina del parque.',
    lat: -33.4550,
    lng: -70.6600,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    reporter: 'Carlos R.',
    verifications: 12,
    resolvedCount: 2,
    status: 'active'
  },
  {
    id: '3',
    type: 'peligro',
    description: 'Semáforo fuera de servicio en intersección principal.',
    lat: -33.4400,
    lng: -70.6500,
    createdAt: new Date(Date.now() - 100000).toISOString(),
    reporter: 'Seba_99',
    verifications: 24,
    resolvedCount: 15,
    status: 'active'
  }
];

export const fetchAlerts = async (): Promise<Alert[]> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  return [...alerts];
};

export const createAlert = async (alert: Omit<Alert, 'id' | 'createdAt' | 'verifications' | 'resolvedCount' | 'status'>): Promise<Alert> => {
  const newAlert: Alert = {
    ...alert,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    verifications: 0,
    resolvedCount: 0,
    status: 'active'
  };
  alerts.push(newAlert);
  return newAlert;
};

export const verifyAlertApi = async (id: string): Promise<void> => {
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.verifications += 1;
  }
};

export const resolveAlertApi = async (id: string): Promise<void> => {
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.resolvedCount += 1;
    // Auto-resolve if enough people confirm (e.g. 3)
    if (alert.resolvedCount >= 3) {
      alert.status = 'resolved';
    }
  }
};