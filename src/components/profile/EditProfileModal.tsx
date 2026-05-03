'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import type { FitnessGoal } from '@/types';
import { GOAL_LABELS } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_GOALS: FitnessGoal[] = ['lose_weight', 'gain_muscle', 'endurance', 'flexibility', 'general_health'];

export default function EditProfileModal({ isOpen, onClose }: Props) {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useApp();
  const [name, setName] = useState(currentUser?.name ?? '');
  const [bio, setBio] = useState(currentUser?.bio ?? '');
  const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatarUrl ?? '');
  const [goals, setGoals] = useState<FitnessGoal[]>(currentUser?.fitnessGoals ?? []);

  function toggleGoal(g: FitnessGoal) {
    setGoals((prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]);
  }

  function handleSave() {
    updateProfile({ name, bio, avatarUrl: avatarUrl || undefined, fitnessGoals: goals });
    addToast({ type: 'success', message: 'Perfil actualizado correctamente.' });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Editar perfil" size="md">
      <div className="p-6 space-y-4">
        <Input label="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="URL de foto de perfil" placeholder="https://..." value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} />
        <Textarea label="Bio" placeholder="Cuéntanos sobre ti y tu viaje fitness..." value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />

        <div>
          <p className="text-sm font-medium text-zinc-300 mb-2">Objetivos</p>
          <div className="flex flex-wrap gap-2">
            {ALL_GOALS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => toggleGoal(g)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all
                  ${goals.includes(g) ? 'border-orange-500 bg-orange-500/10 text-orange-400' : 'border-gym-border text-zinc-500 hover:border-zinc-500'}`}
              >
                {GOAL_LABELS[g]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-2">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleSave} disabled={!name.trim()}>Guardar cambios</Button>
        </div>
      </div>
    </Modal>
  );
}
