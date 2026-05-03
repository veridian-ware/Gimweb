'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User, FitnessGoal, ExperienceLevel, PersonalObjective } from '@/types';
import { getItem, setItem, removeItem, KEYS } from '@/lib/storage';
import { generateId } from '@/lib/utils';

interface RegisterData {
  name: string;
  email: string;
  password: string;
  fitnessGoals: FitnessGoal[];
  experienceLevel: ExperienceLevel;
  objectives: Omit<PersonalObjective, 'id' | 'progressPercent'>[];
}

interface AuthContextValue {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (data: RegisterData) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'name' | 'bio' | 'avatarUrl' | 'fitnessGoals' | 'experienceLevel' | 'objectives'>>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function hashPassword(password: string): string {
  return btoa(password + 'gimweb_salt');
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const sessionUserId = getItem<string>(KEYS.SESSION);
    if (sessionUserId) {
      const users = getItem<User[]>(KEYS.USERS) ?? [];
      const user = users.find((u) => u.id === sessionUserId) ?? null;
      setCurrentUser(user);
    }
    setIsLoading(false);
  }, []);

  function login(email: string, password: string): { success: boolean; error?: string } {
    const users = getItem<User[]>(KEYS.USERS) ?? [];
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, error: 'No existe una cuenta con ese email.' };
    if (user.passwordHash !== hashPassword(password)) return { success: false, error: 'Contraseña incorrecta.' };
    setCurrentUser(user);
    setItem(KEYS.SESSION, user.id);
    return { success: true };
  }

  function register(data: RegisterData): { success: boolean; error?: string } {
    const users = getItem<User[]>(KEYS.USERS) ?? [];
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Ya existe una cuenta con ese email.' };
    }
    const newUser: User = {
      id: generateId(),
      name: data.name,
      email: data.email,
      passwordHash: hashPassword(data.password),
      fitnessGoals: data.fitnessGoals,
      experienceLevel: data.experienceLevel,
      objectives: data.objectives.map((o) => ({ ...o, id: generateId(), progressPercent: 0 })),
      achievements: [],
      joinedAt: new Date().toISOString(),
    };
    setItem(KEYS.USERS, [...users, newUser]);
    setCurrentUser(newUser);
    setItem(KEYS.SESSION, newUser.id);
    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
    removeItem(KEYS.SESSION);
  }

  function updateProfile(updates: Partial<Pick<User, 'name' | 'bio' | 'avatarUrl' | 'fitnessGoals' | 'experienceLevel' | 'objectives'>>) {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    const users = getItem<User[]>(KEYS.USERS) ?? [];
    setItem(KEYS.USERS, users.map((u) => (u.id === updated.id ? updated : u)));
  }

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated: !!currentUser, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
