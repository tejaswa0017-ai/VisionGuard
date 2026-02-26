import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Contact, DeviceSettings, SOSAlert, ActivityEvent } from './types';
import { DEFAULT_SETTINGS, INITIAL_CONTACTS } from './constants';

interface AppContextType {
  // Device State
  isConnected: boolean;
  distance: number;
  battery: number;
  lastConnected: number | null;
  isObstacleDetected: boolean;
  
  // App State
  settings: DeviceSettings;
  contacts: Contact[];
  alerts: SOSAlert[];
  events: ActivityEvent[];
  currentLocation: { lat: number; lng: number };
  
  // Actions
  toggleConnection: () => void;
  updateSettings: (settings: Partial<DeviceSettings>) => void;
  addContact: (contact: Omit<Contact, 'id'>) => void;
  removeContact: (id: string) => void;
  triggerSOS: (type: SOSAlert['triggerType']) => void;
  cancelSOS: (id: string, reason: string) => void;
  
  // Simulation Controls
  simulationMode: 'normal' | 'obstacle' | 'inactivity' | 'fall' | 'disconnect';
  setSimulationMode: (mode: 'normal' | 'obstacle' | 'inactivity' | 'fall' | 'disconnect') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [distance, setDistance] = useState(100);
  const [battery, setBattery] = useState(100);
  const [lastConnected, setLastConnected] = useState<number | null>(null);
  const [settings, setSettings] = useState<DeviceSettings>(DEFAULT_SETTINGS);
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [alerts, setAlerts] = useState<SOSAlert[]>([]);
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [simulationMode, setSimulationMode] = useState<'normal' | 'obstacle' | 'inactivity' | 'fall' | 'disconnect'>('normal');
  const [currentLocation] = useState({ lat: 40.7580, lng: -73.9855 }); // Times Square
  
  const lastMovementTime = useRef(Date.now());
  const lastDistance = useRef(100);

  // Simulation Loop
  useEffect(() => {
    if (!isConnected && simulationMode !== 'disconnect') return;

    const interval = setInterval(() => {
      setDistance(prev => {
        let next = prev;
        switch (simulationMode) {
          case 'normal':
            next = 30 + Math.random() * 120;
            break;
          case 'obstacle':
            next = 15;
            break;
          case 'inactivity':
            next = lastDistance.current;
            break;
          case 'fall':
            // Rapid change then freeze handled by mode switch
            next = lastDistance.current;
            break;
          case 'disconnect':
            setIsConnected(false);
            return prev;
        }
        
        // Track movement for inactivity
        if (Math.abs(next - lastDistance.current) > settings.movementSensitivityCm) {
          lastMovementTime.current = Date.now();
        }
        lastDistance.current = next;
        return next;
      });

      setBattery(prev => Math.max(0, prev - 0.01));
    }, 100);

    return () => clearInterval(interval);
  }, [isConnected, simulationMode, settings.movementSensitivityCm]);

  const toggleConnection = useCallback(() => {
    if (isConnected) {
      setIsConnected(false);
    } else {
      // Simulate pairing delay
      setTimeout(() => {
        setIsConnected(true);
        setLastConnected(Date.now());
      }, 2000);
    }
  }, [isConnected]);

  const updateSettings = useCallback((newSettings: Partial<DeviceSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const addContact = useCallback((contact: Omit<Contact, 'id'>) => {
    setContacts(prev => [...prev, { ...contact, id: Math.random().toString(36).substr(2, 9) }]);
  }, []);

  const removeContact = useCallback((id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  }, []);

  const triggerSOS = useCallback((type: SOSAlert['triggerType']) => {
    const newAlert: SOSAlert = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      latitude: currentLocation.lat,
      longitude: currentLocation.lng,
      triggerType: type,
      status: 'sent',
      contactsNotified: contacts.map(c => c.id),
      messageSent: `EMERGENCY: I need help! Location: https://maps.google.com/?q=${currentLocation.lat},${currentLocation.lng}`,
    };
    setAlerts(prev => [newAlert, ...prev]);
    
    const event: ActivityEvent = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type: 'sos',
      severity: 'critical',
      details: `SOS Alert triggered (${type})`,
      location: currentLocation,
    };
    setEvents(prev => [event, ...prev]);
  }, [contacts, currentLocation]);

  const cancelSOS = useCallback((id: string, reason: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled', cancelledAt: Date.now(), cancellationMessage: reason } : a));
  }, []);

  const isObstacleDetected = isConnected && distance < settings.detectionThresholdCm;

  return (
    <AppContext.Provider value={{
      isConnected, distance, battery, lastConnected, isObstacleDetected,
      settings, contacts, alerts, events, currentLocation,
      toggleConnection, updateSettings, addContact, removeContact, triggerSOS, cancelSOS,
      simulationMode, setSimulationMode
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
