import React, { createContext, useContext, useState, useEffect } from 'react';

type MapStyle = 'dark' | 'satellite' | 'streets';

interface SettingsContextType {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  mapStyle: MapStyle;
  setMapStyle: (style: MapStyle) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (val: boolean) => void;
  showHeatmap: boolean;
  setShowHeatmap: (val: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('setting_dark_mode');
    return saved ? JSON.parse(saved) : true;
  });

  const [mapStyle, setMapStyle] = useState<MapStyle>(() => {
    const saved = localStorage.getItem('setting_map_style');
    return (saved as MapStyle) || 'dark';
  });

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => {
    const saved = localStorage.getItem('setting_notifications');
    return saved ? JSON.parse(saved) : true;
  });

  const [showHeatmap, setShowHeatmap] = useState(() => {
    const saved = localStorage.getItem('setting_heatmap');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('setting_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('setting_map_style', mapStyle);
  }, [mapStyle]);

  useEffect(() => {
    localStorage.setItem('setting_notifications', JSON.stringify(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem('setting_heatmap', JSON.stringify(showHeatmap));
  }, [showHeatmap]);

  return (
    <SettingsContext.Provider value={{ 
      darkMode, setDarkMode, 
      mapStyle, setMapStyle, 
      notificationsEnabled, setNotificationsEnabled,
      showHeatmap, setShowHeatmap
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
