import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AttendanceContext = createContext(null);
const STORAGE_KEY = '@farmwise/attendance';

// Shape: { [dateString]: { marked: true, time: "09:30 AM" } }
function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function AttendanceProvider({ children }) {
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setAttendance(JSON.parse(raw));
      } catch (e) {
        // ignore — fresh start
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = async (next) => {
    setAttendance(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore — non-fatal
    }
  };

  const markAttendance = () => {
    const key = todayKey();
    const next = {
      ...attendance,
      [key]: { marked: true, time: formatTime(new Date()) },
    };
    persist(next);
  };

  const getTodayAttendance = () => attendance[todayKey()] || null;

  const markedToday = !!getTodayAttendance();

  const getAttendanceCount = () => Object.keys(attendance).filter((k) => attendance[k].marked).length;

  return (
    <AttendanceContext.Provider
      value={{
        loading,
        markedToday,
        todayTime: getTodayAttendance()?.time || null,
        markAttendance,
        getTodayAttendance,
        getAttendanceCount,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
}

export function useAttendance() {
  const ctx = useContext(AttendanceContext);
  if (!ctx) throw new Error('useAttendance must be used within AttendanceProvider');
  return ctx;
}
