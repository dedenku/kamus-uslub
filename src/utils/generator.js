export const MODES = {
  dialog: 'Percakapan',
  tulis: 'Tugas menulis',
  mikro: 'Tantangan mikro',
  bedakan: 'Bedakan uslub',
};

export const MODE_DESCRIPTIONS = {
  dialog: 'Kartu situasi dua peran untuk dilatih lisan atau tulis.',
  tulis: 'Tugas menulis dengan genre, target kata, dan ketentuan.',
  mikro: 'Satu uslub per kartu, langkah demi langkah dengan buku di tangan.',
  bedakan: 'Bandingkan uslub yang maknanya berdekatan agar tidak tertukar.',
};

export const VARIASI_MIKRO = [
  'Ubah menjadi kalimat tanya, jika memungkinkan.',
  'Ulangi dalam bentuk lampau.',
  'Ulangi dalam bentuk akan datang.',
  'Buat versi sopan dan versi santai.',
  'Ganti subjeknya menjadi orang kedua.',
  'Buat versi negatifnya, jika memungkinkan.',
  'Sambung dengan satu kalimat alasan.',
];

export const DEFAULT_OPTIONS = {
  mode: 'dialog',
  topik: '',
  bebas: '',
  tingkat: 'menengah',
  n: 3,
  src: 'terarah',
  fungsi: [],
  huruf: 'A',
  manual: [],
  reg: 'auto',
  prefer: true,
};

function hashSeed(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

export function createRng(seed) {
  let a = hashSeed(String(seed));
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickOne(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

export function shuffle(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickN(arr, n, rng) {
  return shuffle(arr, rng).slice(0, n);
}

export function newSeed() {
  return Math.random().toString(36).slice(2, 8);
}

export function selectUslub(options, progress, rng, dataCtx) {
  const { uslubList, uslubById } = dataCtx;
  const now = Date.now();
  const weights = {
    pemula: { rendah: 1, sedang: 0.5, tinggi: 0.1 },
    menengah: { rendah: 0.8, sedang: 1, tinggi: 0.6 },
    lanjut: { rendah: 0.4, sedang: 0.9, tinggi: 1 },
  }[options.tingkat];

  let candidates = uslubList;

  if (options.src === 'manual') {
    candidates = options.manual.map((id) => uslubById[id]).filter(Boolean);
  } else {
    if (options.src === 'huruf') {
      candidates = candidates.filter((u) => u.huruf === options.huruf);
    }
    if (options.src === 'fungsi' && options.fungsi.length) {
      candidates = candidates.filter(
        (u) =>
          options.fungsi.includes(u.fungsi) ||
          u.fungsi_tambahan.some((fx) => options.fungsi.includes(fx))
      );
    }
    if (options.reg !== 'auto') {
      candidates = candidates.filter(
        (u) => u.register === options.reg || u.register === 'netral'
      );
    }
    if (options.topik && options.src === 'terarah') {
      const filtered = candidates.filter((u) => u.topik_cocok.includes(options.topik));
      if (filtered.length >= options.n * 3) {
        candidates = filtered;
      }
    }
  }

  const recentSet = new Set(progress.recent || []);
  const scored = candidates
    .map((u) => {
      const p = progress.u[u.id];
      let score = rng() * 0.8 + (weights[u.kompleksitas] || 0.5) * 2;
      if (options.topik) {
        const idx = u.topik_cocok.indexOf(options.topik);
        if (idx > -1) score += [3, 2, 1, 1][idx] || 1;
      }
      if (options.prefer) {
        if (!p) score += 2;
        else if (p.due <= now) score += 1.5;
      }
      if (recentSet.has(u.id)) score -= 2;
      return [u, score];
    })
    .sort((a, b) => b[1] - a[1]);

  const out = [];
  const fnCount = {};
  const maxPerFn = options.src === 'terarah' ? 2 : 99;

  for (const [u] of scored) {
    if (out.length >= options.n) break;
    if ((fnCount[u.fungsi] || 0) >= maxPerFn) continue;
    fnCount[u.fungsi] = (fnCount[u.fungsi] || 0) + 1;
    out.push(u);
  }
  return out;
}

function getScenario(options, rng, situasiList) {
  if (options.bebas.trim()) {
    return {
      j: options.bebas.trim(),
      tm: 'bebas',
      a: 'Penutur A',
      b: 'Penutur B',
      g: 'membahas topik ini secara wajar',
      tp: options.topik || '',
    };
  }
  const pool = options.topik
    ? situasiList.filter((s) => s.tp === options.topik)
    : situasiList;
  return pickOne(pool.length ? pool : situasiList, rng);
}

export function generateExercise(options, progress, seed, dataCtx) {
  const {
    uslubList,
    fungsiById,
    situasiList,
    twistList,
    batasanList,
    genreList,
    kelompokList,
  } = dataCtx;

  const rng = createRng(seed);
  const selected = selectUslub(options, progress, rng, dataCtx);
  const levelIdx = { pemula: 0, menengah: 1, lanjut: 2 }[options.tingkat];

  const base = {
    seed,
    mode: options.mode,
    topik: options.topik,
    tingkat: options.tingkat,
    t: Date.now(),
    ids: selected.map((u) => u.id),
  };

  if (options.mode === 'dialog') {
    const sc = getScenario(options, rng, situasiList);
    const turns = [6, 8, 12][levelIdx];
    const pl = selected.map((u, i) => {
      const g = Math.min(turns, Math.max(1, Math.round(((i + 0.5) * turns) / selected.length)));
      return { id: u.id, g, w: g % 2 ? 'A' : 'B' };
    });
    return {
      ...base,
      sc,
      turns,
      pl,
      tw: pickOne(twistList, rng),
      bt: pickN(batasanList, levelIdx + 1, rng),
    };
  }

  if (options.mode === 'tulis') {
    const sc = getScenario(options, rng, situasiList);
    const gn = pickOne(genreList, rng);
    return {
      ...base,
      sc,
      gn: gn.n,
      w: gn.k[levelIdx],
      tw: pickOne(twistList, rng),
      bt: pickN(batasanList, 2, rng),
      order: shuffle(base.ids, rng),
    };
  }

  if (options.mode === 'mikro') {
    const pool = options.topik
      ? situasiList.filter((s) => s.tp === options.topik)
      : situasiList;
    return {
      ...base,
      items: selected.map((u) => ({
        id: u.id,
        ide: pickOne(fungsiById[u.fungsi]?.ide_pemakaian || ['Buat satu kalimat alami.'], rng),
        sc: pickOne(pool.length ? pool : situasiList, rng),
        v: pickOne(VARIASI_MIKRO, rng),
      })),
    };
  }

  // Mode 'bedakan'
  const first =
    selected.find((u) => u.kelompok.length > 0) ||
    pickOne(
      uslubList.filter((u) => u.kelompok.length > 0),
      rng
    );
  const cluster = kelompokList[pickOne(first.kelompok, rng)];
  const members = [
    first.id,
    ...pickN(
      cluster.m.filter((id) => id !== first.id),
      2,
      rng
    ),
  ];

  return {
    ...base,
    ids: members,
    cl: cluster.n,
    sc: pickOne(situasiList, rng),
  };
}
