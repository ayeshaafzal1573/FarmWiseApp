import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LIGHT_COLORS, DARK_COLORS, getTypography } from '../theme';

const ThemeContext = createContext(null);
const STORAGE_KEY = '@farmwise/theme';

export function ThemeProvider({ children }) {
  // 'light' | 'dark' | 'system' — user's stored preference.
  const [mode, setModeState] = useState('system');
  const [systemScheme, setSystemScheme] = useState(Appearance.getColorScheme() || 'light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark' || saved === 'system') setModeState(saved);
      } catch (e) {
        // ignore — default to system
      } finally {
        setLoading(false);
      }
    })();

    const sub = Appearance.addChangeListener(({ colorScheme }) => setSystemScheme(colorScheme || 'light'));
    return () => sub.remove();
  }, []);

  const setMode = async (next) => {
    setModeState(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // non-fatal — preference just won't persist this session
    }
  };

  const isDark = mode === 'system' ? systemScheme === 'dark' : mode === 'dark';
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;
  const typography = useMemo(() => getTypography(colors), [colors]);

  const value = useMemo(
    () => ({ mode, setMode, isDark, colors, typography, loading }),
    [mode, isDark, colors, typography, loading]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
