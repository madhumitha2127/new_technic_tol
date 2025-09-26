export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  phone: string;
  emergencyContact: string;
  emergencyRelation: string;
  address: string;
  aadhaar: string;
  medicalConditions: string;
  allergies: string;
  currentMedications: string;
  pastHistory: string;
  specialNotes?: string;
  fingerprintHash: string;
  registeredBy: string;
  lastUpdated: string;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  role: 'hospital' | 'ambulance';
  hospitalName?: string;
  serviceName?: string;
  vehicleType?: string;
  district: string;
  state: string;
  country: string;
  createdAt: string;
}

export interface Hospital {
  id: number;
  name: string;
  distance: string;
  speciality: string;
  phone: string;
  available: boolean;
}

export interface Stats {
  totalPatients: number;
  todayAdded: number;
  todaySearches: number;
}

export interface LocationData {
  [pincode: string]: {
    district: string;
    state: string;
    country: string;
  };
}

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
  duration?: number;
}