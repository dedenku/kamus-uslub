import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { KonteksCard, UslubChecklist } from './SharedBlocks';
import Timer from '../ui/Timer';

export default function ModeTulis({ exercise, pageOverrides, verifiedMap }) {
  const { uslubById } = useData();
  const [draft, setDraft] = useState('');
  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-4">
      <KonteksCard exercise={exercise} />

      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card space-y-4">
        <div>
          <h3 className="font-display text-base font-bold text-brand-navy dark:text-white">
            Tugas Menulis: {exercise.gn} (~{exercise.w} kata)
          </h3>
          <p className="text-sm text-ink-muted dark:text-ink-light-muted mt-0.5">
            {exercise.sc.tm !== 'bebas'
              ? `Tulis dari sudut pandang ${exercise.sc.a} kepada ${exercise.sc.b}.`
              : 'Kembangkan gagasan secara runtut sesuai genre.'}
          </p>
        </div>

        {/* Urutan yang disarankan */}
        <div className="rounded-xl bg-brand-gold-soft/60 dark:bg-brand-gold/10 border border-brand-gold/30 p-3">
          <div className="text-xs font-bold text-brand-navy dark:text-brand-gold-light mb-1.5">
            Urutan Pemakaian yang Disarankan
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
            {exercise.order.map((id, idx) => (
              <React.Fragment key={id}>
                <span>{uslubById[id]?.judul}</span>
                {idx < exercise.order.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-brand-navy/60 dark:text-brand-gold-light/60" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <UslubChecklist
          ids={exercise.order}
          pageOverrides={pageOverrides}
          verifiedMap={verifiedMap}
        />

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted mb-1.5">
            Ketentuan
          </h4>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {exercise.bt.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <Timer />

        {/* Lembar Draf Opsional */}
        <div className="pt-2 border-t border-paper-border dark:border-paper-dark-border no-print">
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="tulis-draft"
              className="text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-ink-light-muted"
            >
              Lembar Draf (Opsional)
            </label>
            <span className="text-xs font-semibold text-brand-navy dark:text-brand-gold-light">
              {wordCount} / {exercise.w} kata
            </span>
          </div>
          <textarea
            id="tulis-draft"
            rows={4}
            dir="auto"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ketik draf kalimat Arab atau catatan kerangkamu di sini..."
            className="w-full rounded-xl border border-paper-border dark:border-paper-dark-border bg-paper dark:bg-brand-navy-deep px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="rounded-2xl bg-white dark:bg-paper-dark border border-paper-border dark:border-paper-dark-border p-4 sm:p-5 shadow-card">
        <h3 className="font-display text-base font-bold text-brand-navy dark:text-white mb-2">
          Cek Diri
        </h3>
        <ul className="list-disc pl-5 text-sm text-ink-muted dark:text-ink-light-muted space-y-1">
          <li>Semua uslub terpakai, tiap uslub minimal sekali.</li>
          <li>Setiap kalimat bisa kamu jelaskan fungsinya.</li>
          <li>Baca ulang sekali untuk memperbaiki ejaan dan harakat.</li>
        </ul>
      </div>
    </div>
  );
}
