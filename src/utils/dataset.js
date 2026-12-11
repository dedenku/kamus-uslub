export const KOMPLEKSITAS_LABEL = {
  rendah: 'Rendah',
  sedang: 'Sedang',
  tinggi: 'Tinggi',
};

export const REGISTER_LABEL = {
  santai: 'Santai',
  netral: 'Netral',
  formal: 'Formal',
};

/**
 * Mengembalikan nomor halaman efektif (memprioritaskan koreksi lokal pengguna jika ada).
 */
export function getEffectivePage(uslub, pageOverrides = {}) {
  if (!uslub) return '';
  return pageOverrides[uslub.id] ?? uslub.halaman;
}
