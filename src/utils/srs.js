export const SRS_DAYS = [0, 1, 2, 4, 8, 16];

export const SRS_BOX_LABELS = [
  'Belum dipelajari',
  'Baru',
  'Mulai dikenal',
  'Belajar',
  'Hampir lancar',
  'Lancar',
];

export const SRS_BOX_COLORS = [
  'bg-stone-200 text-stone-700 dark:bg-slate-700 dark:text-slate-300',
  'bg-accent-terra/15 text-accent-terra dark:bg-accent-terra/25 dark:text-orange-300',
  'bg-brand-gold/20 text-amber-800 dark:bg-brand-gold/25 dark:text-brand-gold-light',
  'bg-brand-navy/15 text-brand-navy dark:bg-sky-900/50 dark:text-sky-300',
  'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  'bg-accent-sage/20 text-accent-sage dark:bg-emerald-800/50 dark:text-emerald-200',
];

const DAY_MS = 86400000;

export function markSeen(progress, ids) {
  const now = Date.now();
  const nextUsers = { ...progress.u };
  ids.forEach((id) => {
    const existing = nextUsers[id];
    nextUsers[id] = existing
      ? { ...existing, n: (existing.n || 0) + 1, last: now }
      : { n: 1, box: 1, last: now, due: now + DAY_MS };
  });
  return nextUsers;
}

/**
 * Nilai penguasaan: 0 = Belum paham (reset ke kotak 1), 1 = Mulai bisa (+1), 2 = Lancar (+2)
 */
export function rateUslub(progress, id, level) {
  const now = Date.now();
  const current = { ...(progress.u[id] || { n: 1, box: 1 }) };
  current.box = level === 0 ? 1 : Math.min(5, (current.box || 1) + level);
  current.last = now;
  current.due = now + SRS_DAYS[current.box] * DAY_MS;

  // Catat aktivitas harian untuk streak
  const todayKey = new Date(now).toISOString().slice(0, 10);
  const activeDays = Array.isArray(progress.activeDays) ? progress.activeDays : [];
  const nextDays = activeDays.includes(todayKey)
    ? activeDays
    : [todayKey, ...activeDays].slice(0, 90);

  return {
    ...progress,
    u: { ...progress.u, [id]: current },
    activeDays: nextDays,
  };
}

export function setUslubBox(progress, id, box) {
  const now = Date.now();
  const nextU = { ...progress.u };
  if (box === 0) {
    delete nextU[id];
  } else {
    nextU[id] = {
      ...(nextU[id] || { n: 0 }),
      box,
      last: now,
      due: now + SRS_DAYS[box] * DAY_MS,
    };
  }
  return { ...progress, u: nextU };
}

export function calculateStreak(activeDays = []) {
  if (!activeDays.length) return 0;
  const set = new Set(activeDays);
  const today = new Date();
  let streak = 0;

  for (let offset = 0; offset < 90; offset++) {
    const d = new Date(today.getTime() - offset * DAY_MS);
    const key = d.toISOString().slice(0, 10);
    if (set.has(key)) {
      streak++;
    } else if (offset === 0) {
      // Belum latihan hari ini, cek kemarin
      continue;
    } else {
      break;
    }
  }
  return streak;
}
