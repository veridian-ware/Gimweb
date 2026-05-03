'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import TrainerCard from './TrainerCard';
import TrainerModal from './TrainerModal';
import Badge from '@/components/ui/Badge';
import type { Trainer, TrainerSpecialty } from '@/types';
import { SPECIALTY_LABELS } from '@/lib/utils';

const ALL_SPECIALTIES: TrainerSpecialty[] = ['weight_loss', 'bodybuilding', 'crossfit', 'yoga', 'nutrition', 'rehabilitation', 'cardio', 'calisthenics'];

export default function TrainerMarketplace() {
  const { trainers } = useApp();
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState<TrainerSpecialty | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState(200);
  const [minRating, setMinRating] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selected, setSelected] = useState<Trainer | null>(null);

  const filtered = trainers.filter((t) => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) && !t.bio.toLowerCase().includes(search.toLowerCase())) return false;
    if (specialty !== 'all' && !t.specialties.includes(specialty)) return false;
    if (t.pricePerHour > maxPrice) return false;
    if (t.rating < minRating) return false;
    if (onlyAvailable && !t.available) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gym-bg">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-display tracking-wider text-white mb-1">PERSONAL TRAINERS</h1>
          <p className="text-sm text-zinc-500">Encuentra al entrenador certificado que te llevará al siguiente nivel.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-gym-card border border-gym-border rounded-2xl p-5 space-y-6 sticky top-20">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <SlidersHorizontal size={16} className="text-orange-400" />
                Filtros
              </div>

              {/* Search */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Buscar trainer..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-lg bg-gym-elevated border border-gym-border text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              {/* Specialty */}
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-2">Especialidad</p>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setSpecialty('all')}
                    className={`text-left text-xs px-3 py-1.5 rounded-lg transition-colors ${specialty === 'all' ? 'bg-orange-500/15 text-orange-400' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
                  >
                    Todas
                  </button>
                  {ALL_SPECIALTIES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpecialty(s)}
                      className={`text-left text-xs px-3 py-1.5 rounded-lg transition-colors ${specialty === s ? 'bg-orange-500/15 text-orange-400' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
                    >
                      {SPECIALTY_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                  <span>Precio máximo</span>
                  <span className="text-orange-400 font-semibold">${maxPrice}/h</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={200}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              {/* Rating */}
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                  <span>Valoración mínima</span>
                  <span className="text-yellow-400 font-semibold">★ {minRating > 0 ? minRating.toFixed(1) : 'Todas'}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={5}
                  step={0.5}
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="w-full accent-yellow-500"
                />
              </div>

              {/* Available only */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="accent-orange-500 w-4 h-4"
                />
                <span className="text-xs text-zinc-400">Solo disponibles</span>
              </label>

              {/* Reset */}
              <button
                onClick={() => { setSearch(''); setSpecialty('all'); setMaxPrice(200); setMinRating(0); setOnlyAvailable(false); }}
                className="w-full text-xs text-zinc-600 hover:text-zinc-400 transition-colors py-1"
              >
                Restablecer filtros
              </button>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <p className="text-xs text-zinc-500 mb-4">{filtered.length} trainer{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}</p>
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-zinc-600">
                <Search size={40} className="mx-auto mb-3 opacity-30" />
                <p>No hay trainers con esos filtros.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((t) => (
                  <TrainerCard key={t.id} trainer={t} onSelect={setSelected} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <TrainerModal trainer={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
