import { DeviceSettings, Contact } from './types';

export const DEFAULT_SETTINGS: DeviceSettings = {
  detectionThresholdCm: 20,
  autoSosEnabled: true,
  inactivityTimeoutMinutes: 5,
  warningDurationSeconds: 30,
  disconnectionTimeoutMinutes: 2,
  fallDetectionEnabled: true,
  movementSensitivityCm: 2,
  safeZones: [],
  theme: 'standard',
  largeText: false,
  voiceFeedback: true,
  buttonSize: 'normal',
  soundEnabled: true,
  vibrationEnabled: true,
};

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Sarah (Mom)',
    phone: '555-0101',
    relationship: 'Family',
    priority: 1,
    receiveManualAlerts: true,
    receiveAutoAlerts: true,
    receiveCancellations: true,
  },
  {
    id: '2',
    name: 'David Chen',
    phone: '555-0102',
    relationship: 'Caregiver',
    priority: 2,
    receiveManualAlerts: true,
    receiveAutoAlerts: true,
    receiveCancellations: true,
  }
];
