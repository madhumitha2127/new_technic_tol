import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
}

type AuthAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_LOADING'; payload: boolean };

const AuthContext = createContext<{
  state: AuthState;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
} | null>(null);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: false
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('punarjeevan_current_user');
    if (storedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(storedUser) });
    }
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const role = email.toLowerCase().includes('hospital') ? 'hospital' : 'ambulance';
        const user: User = {
          id: Date.now().toString(),
          email,
          role,
          district: 'Demo City',
          state: 'Demo State',
          country: 'India',
          createdAt: new Date().toISOString(),
          ...(role === 'hospital' && { hospitalName: 'Demo Medical Center' }),
          ...(role === 'ambulance' && { 
            serviceName: 'Emergency Response Service',
            vehicleType: 'Advanced Life Support'
          })
        };
        
        localStorage.setItem('punarjeevan_current_user', JSON.stringify(user));
        dispatch({ type: 'SET_USER', payload: user });
        dispatch({ type: 'SET_LOADING', payload: false });
        resolve(user);
      }, 1500);
    });
  };

  const logout = () => {
    localStorage.removeItem('punarjeevan_current_user');
    dispatch({ type: 'SET_USER', payload: null });
  };

  return (
    <AuthContext.Provider value={{ state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}