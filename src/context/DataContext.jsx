import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import defaultRawData from '../data/uslub_diperluas.json';

const STORAGE_KEY = 'uslub_custom_data_v2';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [customData, setCustomData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.uslub) && Array.isArray(parsed.fungsi_katalog)) {
          return parsed;
        }
      }
    } catch {
      // Fallback ke data bawaan jika korup
    }
    return null;
  });

  useEffect(() => {
    try {
      if (customData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customData));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Abaikan jika kuota penyimpanan penuh
    }
  }, [customData]);

  const data = customData || defaultRawData;
  const isCustomized = customData !== null;

  const derived = useMemo(() => {
    const uslubList = data.uslub || [];
    const fungsiList = data.fungsi_katalog || [];
    const topikList = data.topik_katalog || [];
    const situasiList = data.situasi || [];
    const twistList = data.twist || [];
    const batasanList = data.batasan || [];
    const genreList = data.genre_tulisan || [];
    const kelompokList = data.kelompok || [];

    return {
      meta: data.meta || defaultRawData.meta,
      uslubList,
      fungsiList,
      topikList,
      situasiList,
      twistList,
      batasanList,
      genreList,
      kelompokList,
      uslubById: Object.fromEntries(uslubList.map((u) => [u.id, u])),
      fungsiById: Object.fromEntries(fungsiList.map((f) => [f.id, f])),
      topikById: Object.fromEntries(topikList.map((t) => [t.id, t])),
      letters: [...new Set(uslubList.map((u) => u.huruf))].sort(),
    };
  }, [data]);

  const updateSection = (sectionKey, nextValue) => {
    const base = customData ? { ...customData } : { ...defaultRawData };
    base[sectionKey] = nextValue;
    if (sectionKey === 'uslub' && base.meta) {
      base.meta = { ...base.meta, jumlah_uslub: nextValue.length };
    }
    setCustomData(base);
  };

  const importFullData = (parsed) => {
    const requiredArrays = [
      'uslub',
      'fungsi_katalog',
      'topik_katalog',
      'situasi',
      'twist',
      'batasan',
      'genre_tulisan',
      'kelompok',
    ];
    for (const key of requiredArrays) {
      if (!Array.isArray(parsed?.[key])) {
        throw new Error(`Bagian "${key}" tidak ditemukan atau bukan daftar.`);
      }
    }
    setCustomData({
      meta: parsed.meta || defaultRawData.meta,
      ...parsed,
    });
  };

  const resetToDefault = () => {
    setCustomData(null);
  };

  const value = {
    data,
    ...derived,
    isCustomized,
    updateSection,
    importFullData,
    resetToDefault,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData harus dipanggil di dalam DataProvider');
  return ctx;
}
