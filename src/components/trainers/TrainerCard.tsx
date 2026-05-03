'use client';

import React from 'react';
import { Star, Clock, Award, CheckCircle, XCircle } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import type { Trainer } from '@/types';
import { SPECIALTY_LABELS } from '@/lib/utils';

interface Props {
  trainer: Trainer;
  onSelect: (trainer: Trainer) => void;
}

export default function TrainerCard({ trainer, onSelect }: Props) {
  return (
    <article className="bg-gym-card border border-gym-border rounded-2xl overflow-hidden shadow-card hover:border-zinc-600 hover:shadow-[0_8px_32px_rgba(0,0,0,0.7)] transition-all group animate-fade-in">
      {/* Photo + availability */}
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={trainer.photoUrl}
          alt={trainer.name}
          className="w-full h-48 object-cover"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
        />
        <div className={`absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${trainer.available ? 'bg-green-500/90 text-white' : 'bg-zinc-800/90 text-zinc-400'}`}>
          {trainer.available ? <CheckCircle size={12} /> : <XCircle size={12} />}
          {trainer.available ? 'Disponible' : 'No disponible'}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-white text-base">{trainer.name}</h3>
          <div className="flex items-center gap-1 text-sm">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 font-semibold">{trainer.rating.toFixed(1)}</span>
            <span className="text-zinc-600 text-xs">({trainer.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
          <span className="flex items-center gap-1"><Clock size={11} /> {trainer.yearsExperience} años exp.</span>
          <span className="flex items-center gap-1"><Award size={11} /> {trainer.certifications.length} certs.</span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed mb-3 line-clamp-2">{trainer.bio}</p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1 mb-4">
          {trainer.specialties.map((s) => (
            <Badge key={s} className="bg-zinc-700/60 text-zinc-300 border-zinc-600 text-[10px]">
              {SPECIALTY_LABELS[s]}
            </Badge>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-display text-orange-400">${trainer.pricePerHour}</span>
            <span className="text-xs text-zinc-500">/hora</span>
          </div>
          <Button size="sm" variant="primary" onClick={() => onSelect(trainer)}>
            Ver perfil
          </Button>
        </div>
      </div>
    </article>
  );
}
