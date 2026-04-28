import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateCurrentPhase, predictNextPeriod } from '../utils/phaseEngine';

const STORAGE_KEY = '@cycle_tracker:last_period_start';
const PhaseContext = createContext(null);

export function PhaseProvider({ children }) {
  const [lastPeriodStart, setLastPeriodStart] = useState(null);
  const [phaseData, setPhaseData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) {
        const date = new Date(stored);
        setLastPeriodStart(date);
        setPhaseData(calculateCurrentPhase(date));
      }
      setLoading(false);
    });
  }, []);

  const updateLastPeriodStart = useCallback(async (date) => {
    await AsyncStorage.setItem(STORAGE_KEY, date.toISOString());
    setLastPeriodStart(date);
    setPhaseData(calculateCurrentPhase(date));
  }, []);

  const nextPeriod = lastPeriodStart ? predictNextPeriod(lastPeriodStart) : null;

  return (
    <PhaseContext.Provider
      value={{ lastPeriodStart, phaseData, nextPeriod, updateLastPeriodStart, loading }}
    >
      {children}
    </PhaseContext.Provider>
  );
}

export function usePhase() {
  const ctx = useContext(PhaseContext);
  if (!ctx) throw new Error('usePhase must be used inside PhaseProvider');
  return ctx;
}
