import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import { loginUser, logoutUser, registerUser, subscribeToAuthChanges } from '../services/authService';

interface AuthContextValue {
  user: User | null; // giriş yapan görevli; giriş yoksa null
  isInitializing: boolean; // uygulama açılırken kayıtlı oturum kontrol ediliyor mu
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Firebase giriş durumunu dinliyoruz. Giriş, çıkış veya kayıt olunca burası tekrar çalışır.
    const unsubscribe = subscribeToAuthChanges((firebaseUser) => {
      setUser(firebaseUser);
      setIsInitializing(false);
    });
    // Bileşen ekrandan kalkınca dinlemeyi durdur (bellek sızıntısı olmasın)
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isInitializing, login: loginUser, register: registerUser, logout: logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth, AuthProvider içinde kullanılmalıdır.');
  }
  return context;
}
