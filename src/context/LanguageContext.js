import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGUAGES, translate } from '../i18n/translations';

const LanguageContext = createContext(null);
const STORAGE_KEY = '@farmwise/language';
const CODES = LANGUAGES.map((l) => l.code);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved && CODES.includes(saved)) setLanguageState(saved);
      } catch (e) {
        // ignore — default to English
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const setLanguage = async (next) => {
    if (!CODES.includes(next)) return;
    setLanguageState(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // non-fatal — preference just won't persist this session
    }
  };

  const meta = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const isRTL = !!meta.rtl;
  const locale = meta.locale;

  const t = useMemo(() => (key, params) => translate(language, key, params), [language]);

  // Text-block style for RTL-aware paragraphs (lesson body, questions,
  // chat bubbles, etc). Spread onto a Text style array.
  const textDir = useMemo(
    () => ({ textAlign: isRTL ? 'right' : 'left', writingDirection: isRTL ? 'rtl' : 'ltr' }),
    [isRTL]
  );
  // Row direction for icon+label rows so the icon sits on the leading edge.
  const rowDir = isRTL ? 'row-reverse' : 'row';

  const value = useMemo(
    () => ({ language, setLanguage, languages: LANGUAGES, isRTL, locale, t, textDir, rowDir, loading }),
    [language, isRTL, locale, t, textDir, rowDir, loading]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
