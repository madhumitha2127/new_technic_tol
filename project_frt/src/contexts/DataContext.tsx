import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Patient, Stats, Hospital } from '../types';

interface DataState {
  patients: Patient[];
  stats: Stats;
  nearbyHospitals: Hospital[];
  currentPatient: Patient | null;
}

type DataAction =
  | { type: 'SET_PATIENTS'; payload: Patient[] }
  | { type: 'ADD_PATIENT'; payload: Patient }
  | { type: 'UPDATE_STATS'; payload: Partial<Stats> }
  | { type: 'SET_CURRENT_PATIENT'; payload: Patient | null };

const DataContext = createContext<{
  state: DataState;
  addPatient: (patient: Patient) => void;
  searchPatients: (term: string) => Patient[];
  findPatientByFingerprint: () => Patient | null;
  updateSearchStats: () => void;
} | null>(null);

const samplePatients: Patient[] = [
  {
    id: "P001",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    bloodGroup: "B+",
    phone: "9876543210",
    emergencyContact: "9876543211",
    emergencyRelation: "Wife",
    address: "123 Main Street, T. Nagar, Chennai - 600017",
    aadhaar: "1234-5678-9012",
    medicalConditions: "Type 2 Diabetes Mellitus, Essential Hypertension",
    allergies: "Penicillin, Shellfish",
    currentMedications: "Metformin 500mg BD, Amlodipine 5mg OD",
    pastHistory: "Appendectomy (2019), No known drug allergies except mentioned",
    specialNotes: "Patient wears hearing aid in right ear",
    fingerprintHash: "fp_rajesh_123",
    lastUpdated: "2025-08-20",
    registeredBy: "Apollo Hospital Chennai",
    createdAt: "2025-01-15T10:30:00Z"
  },
  {
    id: "P002", 
    name: "Priya Sharma",
    age: 32,
    gender: "Female",
    bloodGroup: "A+",
    phone: "9876543212",
    emergencyContact: "9876543213",
    emergencyRelation: "Husband",
    address: "456 Park Road, Bandra West, Mumbai - 400050",
    aadhaar: "2345-6789-0123",
    medicalConditions: "Bronchial Asthma, Migraine",
    allergies: "Dust mites, Pollen",
    currentMedications: "Salbutamol inhaler PRN, Sumatriptan 50mg PRN",
    pastHistory: "No major surgeries, Childhood asthma since age 8",
    specialNotes: "Carries inhaler at all times",
    fingerprintHash: "fp_priya_456",
    lastUpdated: "2025-08-18",
    registeredBy: "Max Hospital Mumbai",
    createdAt: "2025-02-10T14:20:00Z"
  },
  {
    id: "P003",
    name: "Amit Patel",
    age: 28,
    gender: "Male",
    bloodGroup: "O+",
    phone: "9876543214",
    emergencyContact: "9876543215",
    emergencyRelation: "Father",
    address: "789 Garden Street, Koramangala, Bangalore - 560034",
    aadhaar: "3456-7890-1234",
    medicalConditions: "No chronic conditions",
    allergies: "Shellfish, Latex",
    currentMedications: "None",
    pastHistory: "Fracture right radius (2023) - healed completely",
    specialNotes: "Marathon runner, very active lifestyle",
    fingerprintHash: "fp_amit_789",
    lastUpdated: "2025-08-15",
    registeredBy: "Fortis Hospital Bangalore",
    createdAt: "2025-03-05T09:45:00Z"
  }
];

const nearbyHospitals: Hospital[] = [
  { id: 1, name: "City General Hospital", distance: "0.8 km", speciality: "Emergency Care", phone: "+91-9876543220", available: true },
  { id: 2, name: "Metro Medical Center", distance: "1.5 km", speciality: "Multi-speciality", phone: "+91-9876543221", available: true },
  { id: 3, name: "Emergency Trauma Center", distance: "2.3 km", speciality: "Trauma Surgery", phone: "+91-9876543222", available: true },
  { id: 4, name: "Heart Care Hospital", distance: "3.1 km", speciality: "Cardiology", phone: "+91-9876543223", available: false }
];

function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_PATIENTS':
      return { ...state, patients: action.payload };
    case 'ADD_PATIENT':
      return { ...state, patients: [...state.patients, action.payload] };
    case 'UPDATE_STATS':
      return { ...state, stats: { ...state.stats, ...action.payload } };
    case 'SET_CURRENT_PATIENT':
      return { ...state, currentPatient: action.payload };
    default:
      return state;
  }
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, {
    patients: samplePatients,
    stats: { totalPatients: samplePatients.length, todayAdded: 0, todaySearches: 0 },
    nearbyHospitals,
    currentPatient: null
  });

  useEffect(() => {
    const storedPatients = localStorage.getItem('punarjeevan_patients');
    const storedStats = localStorage.getItem('punarjeevan_stats');
    
    if (storedPatients) {
      dispatch({ type: 'SET_PATIENTS', payload: JSON.parse(storedPatients) });
    }
    
    if (storedStats) {
      dispatch({ type: 'UPDATE_STATS', payload: JSON.parse(storedStats) });
    }
  }, []);

  const addPatient = (patient: Patient) => {
    dispatch({ type: 'ADD_PATIENT', payload: patient });
    dispatch({ type: 'UPDATE_STATS', payload: { 
      totalPatients: state.stats.totalPatients + 1,
      todayAdded: state.stats.todayAdded + 1 
    }});
    
    const updatedPatients = [...state.patients, patient];
    const updatedStats = { 
      ...state.stats, 
      totalPatients: state.stats.totalPatients + 1,
      todayAdded: state.stats.todayAdded + 1 
    };
    
    localStorage.setItem('punarjeevan_patients', JSON.stringify(updatedPatients));
    localStorage.setItem('punarjeevan_stats', JSON.stringify(updatedStats));
  };

  const searchPatients = (term: string): Patient[] => {
    if (!term) return state.patients;
    
    const lowercaseTerm = term.toLowerCase();
    return state.patients.filter(patient =>
      patient.name.toLowerCase().includes(lowercaseTerm) ||
      patient.phone.includes(term) ||
      patient.aadhaar.replace(/-/g, '').includes(term.replace(/-/g, '')) ||
      patient.medicalConditions.toLowerCase().includes(lowercaseTerm)
    );
  };

  const findPatientByFingerprint = (): Patient | null => {
    // Simulate fingerprint matching - return random patient for demo
    if (state.patients.length > 0) {
      return state.patients[Math.floor(Math.random() * state.patients.length)];
    }
    return null;
  };

  const updateSearchStats = () => {
    const newStats = { ...state.stats, todaySearches: state.stats.todaySearches + 1 };
    dispatch({ type: 'UPDATE_STATS', payload: newStats });
    localStorage.setItem('punarjeevan_stats', JSON.stringify(newStats));
  };

  return (
    <DataContext.Provider value={{ 
      state, 
      addPatient, 
      searchPatients, 
      findPatientByFingerprint,
      updateSearchStats
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}