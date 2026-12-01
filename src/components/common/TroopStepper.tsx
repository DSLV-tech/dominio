// ─── TroopStepper ─────────────────────────────────────────────────────────────
// Selettore numerico − / + con "Tutte": rinforzi, spostamenti, soglia del blitz.

import { memo } from 'react';

interface TroopStepperProps {
  readonly value: number;
  /** Minimo selezionabile (predefinito 1), es. i dadi da far entrare dopo una conquista. */
  readonly min?: number;
  readonly max?: number;
  readonly onChange: (n: number) => void;
  readonly label?: string;
}

export const TroopStepper = memo(function TroopStepper({ value, min = 1, max, onChange, label = 'Truppe per click' }: TroopStepperProps) {
  const atMax = max !== undefined && value >= max;
  return (
    <div className="troops" role="group" aria-label={label}>
      <button type="button" className="troops__btn" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Meno truppe">−</button>
      <span className="troops__value" aria-live="polite">{value}</span>
      <button type="button" className="troops__btn" onClick={() => onChange(max !== undefined ? Math.min(max, value + 1) : value + 1)} disabled={atMax} aria-label="Più truppe">+</button>
      {max !== undefined && max > min && (
        <button type="button" className="troops__all" onClick={() => onChange(max)} disabled={atMax}>Tutte</button>
      )}
    </div>
  );
});
