import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);
const STORAGE_KEY = '@farmwise/user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        // ignore — fresh start
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // MVP mock login: no real backend/validation.
  // Any non-empty name + CNIC + password "logs in" successfully — the
  // password itself is never persisted, only checked for presence by the
  // login screen.
  const login = async ({ name, cnic }) => {
    const newUser = { name: name?.trim() || 'Farmer', cnic: cnic?.trim() || '' };
    setUser(newUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    return newUser;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
