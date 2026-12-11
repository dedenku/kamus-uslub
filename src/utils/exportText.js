import { getEffectivePage } from './dataset';
import { MODES } from './generator';

export function formatExerciseToText(exercise, pageOverrides = {}, uslubById = {}) {
  const lines = [];
  const uslubs = exercise.ids.map((id) => uslubById[id]).filter(Boolean);

  lines.push(`LATIHAN USLUB — ${MODES[exercise.mode]} (kode ${exercise.seed})`);
  if (exercise.sc) {
    lines.push(
      `Situasi: ${exercise.sc.j}${
        exercise.sc.tm !== 'bebas'
          ? ` (${exercise.sc.tm}). ${exercise.sc.a} dan ${exercise.sc.b}. Tujuan: ${exercise.sc.g}`
          : ''
      }`
    );
  }
  if (exercise.cl) lines.push(`Kelompok: ${exercise.cl}`);

  lines.push('Uslub:');
  uslubs.forEach((u) => {
    lines.push(`- ${u.judul} (hlm ${getEffectivePage(u, pageOverrides)})`);
  });

  if (exercise.tw) lines.push(`Kejutan: ${exercise.tw}`);
  if (exercise.bt) exercise.bt.forEach((b) => lines.push(`Ketentuan: ${b}`));
  if (exercise.turns) lines.push(`Panjang: ${exercise.turns} giliran`);
  if (exercise.gn) lines.push(`Jenis tulisan: ${exercise.gn}, sekitar ${exercise.w} kata`);
  if (exercise.items) {
    exercise.items.forEach((item) => {
      const u = uslubById[item.id];
      if (u) {
        lines.push(`- ${u.judul}: ${item.ide} Variasi: ${item.v}`);
      }
    });
  }

  return lines.join('\n');
}
