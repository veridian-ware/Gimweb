'use client';

import React, { useState } from 'react';
import { Plus, Check, Trash2, Calendar } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useApp } from '@/context/AppContext';
import { generateId } from '@/lib/utils';
import type { PersonalObjective } from '@/types';

export default function GoalsProgress() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  if (!currentUser) return null;

  function updateProgress(id: string, value: number) {
    if (!currentUser) return;
    const updated = currentUser.objectives.map((o) => o.id === id ? { ...o, progressPercent: value } : o);
    updateProfile({ objectives: updated });
  }

  function toggleComplete(id: string) {
    if (!currentUser) return;
    const updated = currentUser.objectives.map((o) =>
      o.id === id ? { ...o, completedAt: o.completedAt ? undefined : new Date().toISOString(), progressPercent: o.completedAt ? o.progressPercent : 100 } : o
    );
    updateProfile({ objectives: updated });
  }

  function removeObjective(id: string) {
    if (!currentUser) return;
    updateProfile({ objectives: currentUser.objectives.filter((o) => o.id !== id) });
    addToast({ type: 'info', message: 'Meta eliminada.' });
  }

  function addObjective() {
    if (!newTitle.trim() || !currentUser) return;
    const obj: PersonalObjective = {
      id: generateId(),
      title: newTitle.trim(),
      description: '',
      targetDate: newDate,
      progressPercent: 0,
    };
    updateProfile({ objectives: [...currentUser.objectives, obj] });
    setNewTitle('');
    setNewDate('');
    setShowAdd(false);
    addToast({ type: 'success', message: 'Nueva meta añadida.' });
  }

  return (
    <div className="bg-gym-card border border-gym-border rounded-2xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-white">Mis metas personales</h2>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 transition-colors"
        >
          <Plus size={14} /> Añadir meta
        </button>
      </div>

      {currentUser.objectives.length === 0 ? (
        <div className="text-center py-8 text-zinc-600">
          <p className="text-sm">No tienes metas definidas aún.</p>
          <button onClick={() => setShowAdd(true)} className="text-orange-400 text-sm mt-2 hover:underline">Añade tu primera meta</button>
        </div>
      ) : (
        <div className="space-y-5">
          {currentUser.objectives.map((obj) => (
            <div key={obj.id} className={`rounded-xl border p-4 transition-all ${obj.completedAt ? 'border-green-500/30 bg-green-500/5' : 'border-gym-border bg-gym-elevated'}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${obj.completedAt ? 'text-green-400 line-through opacity-70' : 'text-white'}`}>{obj.title}</p>
                  {obj.targetDate && (
                    <p className="text-xs text-zinc-600 mt-0.5 flex items-center gap-1">
                      <Calendar size={10} />
                      Objetivo: {new Date(obj.targetDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1 ml-3">
                  <button
                    onClick={() => toggleComplete(obj.id)}
                    className={`p-1.5 rounded-lg transition-colors ${obj.completedAt ? 'text-green-400 bg-green-500/10' : 'text-zinc-600 hover:text-green-400 hover:bg-green-500/10'}`}
                    title={obj.completedAt ? 'Marcar como pendiente' : 'Marcar como completada'}
                  >
                    <Check size={14} />
                  </button>
                  <button onClick={() => removeObjective(obj.id)} className="p-1.5 rounded-lg text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              {!obj.completedAt && (
                <div>
                  <ProgressBar value={obj.progressPercent} showPercent />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={obj.progressPercent}
                    onChange={(e) => updateProgress(obj.id, Number(e.target.value))}
                    className="w-full mt-2 accent-orange-500 cursor-pointer"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Nueva meta" size="sm">
        <div className="p-6 space-y-4">
          <Input label="Título de la meta" placeholder="Ej: Correr 5km sin parar" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
          <Input label="Fecha objetivo (opcional)" type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setShowAdd(false)}>Cancelar</Button>
            <Button variant="primary" onClick={addObjective} disabled={!newTitle.trim()}>Añadir</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
