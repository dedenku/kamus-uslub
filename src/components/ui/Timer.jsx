import React, { useState, useEffect } from 'react';
import { Timer as TimerIcon, Play, Square, RotateCcw } from 'lucide-react';

export default function Timer() {
  const [minutes, setMinutes] = useState(10);
  const [left, setLeft] = useState(null);

  useEffect(() => {
    if (left === null || left <= 0) return;
    const id = setTimeout(() => setLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  const formatTime = (sec) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const totalSec = minutes * 60;
  const pct = left !== null ? Math.max(0, Math.round((left / totalSec) * 100)) : 100;

  return (
    <div className="rounded-2xl bg-paper dark:bg-brand-navy-deep/60 border border-paper-border dark:border-paper-dark-border p-3.5">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-navy dark:text-brand-gold-light">
          <TimerIcon className="h-4 w-4" />
          <span>Pengatur Waktu</span>
        </div>

        <select
          aria-label="Durasi timer"
          value={minutes}
          disabled={left !== null}
          onChange={(e) => setMinutes(Number(e.target.value))}
          className="rounded-xl border border-paper-border dark:border-paper-dark-border bg-white dark:bg-paper-dark px-2.5 py-1.5 text-sm font-medium disabled:opacity-60"
        >
          {[3, 5, 10, 15, 20].map((m) => (
            <option key={m} value={m}>
              {m} menit
            </option>
          ))}
        </select>

        {left === null ? (
          <button
            type="button"
            onClick={() => setLeft(minutes * 60)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy hover:bg-brand-navy-light text-white px-3 py-1.5 text-sm font-semibold transition"
          >
            <Play className="h-3.5 w-3.5" />
            Mulai
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setLeft(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent-terra/15 text-accent-terra hover:bg-accent-terra/25 px-3 py-1.5 text-sm font-semibold transition"
            >
              <Square className="h-3.5 w-3.5" />
              Hentikan
            </button>
            <button
              type="button"
              onClick={() => setLeft(minutes * 60)}
              aria-label="Reset timer"
              className="inline-flex items-center gap-1 rounded-xl border border-paper-border dark:border-paper-dark-border px-2.5 py-1.5 text-sm hover:bg-white dark:hover:bg-paper-dark transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </>
        )}

        {left !== null && (
          <div className="ml-auto flex items-center gap-2">
            <span
              className={`font-display text-2xl font-bold tabular-nums ${
                left === 0
                  ? 'text-accent-terra animate-pulse'
                  : 'text-brand-navy dark:text-brand-gold-light'
              }`}
              aria-live="off"
            >
              {formatTime(left)}
            </span>
          </div>
        )}
      </div>

      {left !== null && (
        <div className="mt-2.5">
          <div className="h-1.5 w-full rounded-full bg-paper-border dark:bg-paper-dark-border overflow-hidden">
            <div
              className="h-full bg-brand-gold transition-all duration-1000"
              style={{ width: `${pct}%` }}
            />
          </div>
          {left === 0 && (
            <p className="text-xs font-semibold text-accent-terra mt-1.5">
              Waktu habis! Selesaikan kalimatmu dengan tenang.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
