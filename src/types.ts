export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship: 'Family' | 'Friend' | 'Caregiver' | 'Medical' | 'Other';
  priority: number;
  photoUrl?: string;
  receiveManualAlerts: boolean;
  receiveAutoAlerts: boolean;
  receiveCancellations: boolean;
}

export interface SOSAlert {
  id: string;
  timestamp: number;
  latitude: number;
  longitude: number;
  triggerType: 'manual' | 'auto_inactivity' | 'auto_fall' | 'auto_disconnect';
  status: 'sent' | 'pending' | 'failed' | 'cancelled';
  contactsNotified: string[];
  messageSent: string;
  cancelledAt?: number;
  cancellationMessage?: string;
}

export interface DeviceSettings {
  detectionThresholdCm: number;
  autoSosEnabled: boolean;
  inactivityTimeoutMinutes: number;
  warningDurationSeconds: number;
  disconnectionTimeoutMinutes: number;
  fallDetectionEnabled: boolean;
  movementSensitivityCm: number;
  safeZones: { lat: number; lng: number; radius: number; name: string }[];
  theme: 'standard' | 'high-contrast';
  largeText: boolean;
  voiceFeedback: boolean;
  buttonSize: 'normal' | 'large' | 'extra-large';
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

export interface ActivityEvent {
  id: string;
  timestamp: number;
  type: 'sos' | 'obstacle' | 'connection' | 'inactivity' | 'battery';
  severity: 'low' | 'medium' | 'high' | 'critical';
  details: string;
  location?: { lat: number; lng: number };
}
