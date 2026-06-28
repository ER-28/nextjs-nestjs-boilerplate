'use client';

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { api } from './api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthResponse {
  access_token: string;
  user: User;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

let _snapshot: string | null = null;
let _user: User | null = null;

function getAuthUser(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const token = localStorage.getItem('access_token');
    const stored = localStorage.getItem('user');
    if (token && stored) {
      if (_snapshot === stored) return _user;
      _snapshot = stored;
      _user = JSON.parse(stored);
      return _user;
    }
  } catch {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }
  if (_snapshot !== null) {
    _snapshot = null;
    _user = null;
  }
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribe, getAuthUser, () => null);
  const isLoading = false;

  const signIn = useCallback(async (email: string, password: string) => {
    const data = await api.post<AuthResponse>('/auth/login', { email, password }, true);
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user', JSON.stringify(data.user));
    _snapshot = JSON.stringify(data.user);
    _user = data.user;
    window.dispatchEvent(new Event('storage'));
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    const data = await api.post<AuthResponse>('/auth/signup', { email, password, name }, true);
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('user', JSON.stringify(data.user));
    _snapshot = JSON.stringify(data.user);
    _user = data.user;
    window.dispatchEvent(new Event('storage'));
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    _snapshot = null;
    _user = null;
    window.dispatchEvent(new Event('storage'));
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, signIn, signUp, signOut, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
