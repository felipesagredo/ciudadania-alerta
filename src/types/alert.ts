export type AlertType = 'ruido' | 'basura' | 'peligro' | 'robo';

export interface Alert {
  id: string;
  type: AlertType;
  description: string;
  lat: number;
  lng: number;
  createdAt: string;
  reporter: string;
  verifications: number; // Number of people who confirmed this
  isVerifiedByUser?: boolean; // Local state for the current session
  media?: {
    type: 'image' | 'video' | 'audio';
    url: string;
  }[];
}