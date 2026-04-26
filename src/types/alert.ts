export type AlertType = 'ruido' | 'basura' | 'peligro' | 'robo';

export interface Alert {
  id: string;
  type: AlertType;
  description: string;
  lat: number;
  lng: number;
  createdAt: string;
  reporter: string;
  verifications: number; 
  isVerifiedByUser?: boolean;
  resolvedCount: number; // Number of people who say this is resolved
  isResolvedByUser?: boolean;
  status: 'active' | 'resolved';
  media?: {
    type: 'image' | 'video' | 'audio';
    url: string;
  }[];
}