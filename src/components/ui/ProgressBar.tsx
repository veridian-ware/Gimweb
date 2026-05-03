'use client';

import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercent?: boolean;
  color?: 'orange' | 'cyan' | 'green';
}

const colors: Record<string, string> = {
  orange: 'bg-orange-500',
  cyan: 'bg-cyan-500',
  green: 'bg-green-500',
};

export default function ProgressBar({ value, max = 100, label, showPercent = true, color = 'orange' }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between mb-1.5">
          {label && <span className="text-xs text-zinc-400">{label}</span>}
          {showPercent && <span className="text-xs font-semibold text-zinc-300">{pct}%</span>}
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-gym-border overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colors[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
