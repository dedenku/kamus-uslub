import { useState, useEffect } from 'react';

export function useLocalStorage(key, defaultValue, legacyKey = null) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        return { ...defaultValue, ...JSON.parse(raw) };
      }
      if (legacyKey) {
        const legacyRaw = localStorage.getItem(legacyKey);
        if (legacyRaw) {
          return { ...defaultValue, ...JSON.parse(legacyRaw) };
        }
      }
      return defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan jika kuota penyimpanan penuh
    }
  }, [key, value]);

  return [value, setValue];
}
