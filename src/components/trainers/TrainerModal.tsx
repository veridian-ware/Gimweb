'use client';

import React, { useState } from 'react';
import { Star, Mail, Clock, Award, CheckCircle, XCircle, X } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import type { Trainer } from '@/types';
import { SPECIALTY_LABELS } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import ContactModal from './ContactModal';

interface Props {
  trainer: Trainer | null;
  onClose: () => void;
}

export default function TrainerModal({ trainer, onClose }: Props) {
  const { isAuthenticated } = useAuth();
  const { addToast } = useApp();
  const [showContact, setShowContact] = useState(false);

  if (!trainer) return null;

  function handleContact() {
    if (!isAuthenticated) {
      addToast({ type: 'info', message: 'Inicia sesión para contactar con el trainer.' });
      return;
    }
    setShowContact(true);
  }

  return (
    <>
      <Modal isOpen={!!trainer} onClose={onClose} size="xl">
        <div className="overflow-y-auto">
          {/* Header image */}
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={trainer.photoUrl} alt={trainer.name} className="w-full h-64 object-cover" />
            <button onClick={onClose} className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors">
              <X size={18} />
            </button>
            <div className={`absolute bottom-3 left-3 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium ${trainer.available ? 'bg-green-500 text-white' : 'bg-zinc-700 text-zinc-400'}`}>
              {trainer.available ? <CheckCircle size={12} /> : <XCircle size={12} />}
              {trainer.available ? 'Disponible' : 'No disponible'}
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Name + rating */}
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{trainer.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className={i < Math.round(trainer.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-700'} />
                    ))}
                  </div>
                  <span className="text-sm text-zinc-400">{trainer.rating.toFixed(1)} ({trainer.reviewCount} reseñas)</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-display text-orange-400">${trainer.pricePerHour}</p>
                <p className="text-xs text-zinc-500">por hora</p>
              </div>
            </div>

            {/* Meta */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-gym-elevated border border-gym-border">
                <Clock size={16} className="text-orange-400" />
                <div>
                  <p className="text-xs text-zinc-500">Experiencia</p>
                  <p className="text-sm font-semibold text-white">{trainer.yearsExperience} años</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-gym-elevated border border-gym-border">
                <Award size={16} className="text-cyan-400" />
                <div>
                  <p className="text-xs text-zinc-500">Certificaciones</p>
                  <p className="text-sm font-semibold text-white">{trainer.certifications.length}</p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <h3 className="text-sm font-semibold text-zinc-300 mb-2">Sobre mí</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{trainer.bio}</p>
            </div>

            {/* Specialties */}
            <div>
              <h3 className="text-sm font-semibold text-zinc-300 mb-2">Especialidades</h3>
              <div className="flex flex-wrap gap-2">
                {trainer.specialties.map((s) => (
                  <Badge key={s} className="bg-orange-500/15 text-orange-400 border-orange-500/30">{SPECIALTY_LABELS[s]}</Badge>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-sm font-semibold text-zinc-300 mb-2">Certificaciones</h3>
              <div className="flex flex-wrap gap-2">
                {trainer.certifications.map((c) => (
                  <Badge key={c} className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">{c}</Badge>
                ))}
              </div>
            </div>

            {/* Reviews */}
            {trainer.reviews.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-zinc-300 mb-3">Reseñas recientes</h3>
                <div className="space-y-3">
                  {trainer.reviews.map((r) => (
                    <div key={r.id} className="p-4 rounded-xl bg-gym-elevated border border-gym-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-white">{r.authorName}</span>
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12} className={i < r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-700'} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <Button variant="primary" size="lg" className="w-full" onClick={handleContact}>
              <Mail size={16} />
              Contactar con {trainer.name.split(' ')[0]}
            </Button>
          </div>
        </div>
      </Modal>

      <ContactModal trainer={trainer} isOpen={showContact} onClose={() => setShowContact(false)} />
    </>
  );
}
