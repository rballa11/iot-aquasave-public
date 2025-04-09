import React, { createContext, useState, ReactNode } from 'react';

interface Location {
  latitude: number;
  longitude: number;
}

interface AlertSettings {
  radius: number;
  location: Location;
}

interface AlertSettingsContextType {
  alertSettings: AlertSettings | null;
  setAlertSettings: (settings: AlertSettings) => void;
}

export const AlertSettingsContext = createContext<AlertSettingsContextType>({
  alertSettings: null,
  setAlertSettings: () => {},
});

export const AlertSettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [alertSettings, setAlertSettings] = useState<AlertSettings | null>(null);

  return (
    <AlertSettingsContext.Provider value={{ alertSettings, setAlertSettings }}>
      {children}
    </AlertSettingsContext.Provider>
  );
};
