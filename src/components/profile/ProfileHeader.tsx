'use client';

import React, { useState } from 'react';
import { Edit2, Calendar, Star } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import EditProfileModal from './EditProfileModal';
import type { User } from '@/types';
import { GOAL_LABELS, EXPERIENCE_LABELS } from '@/lib/utils';

interface Props {
  user: User;
}

const EXPERIENCE_COLORS: Record<string, string> = {
  beginner: 'bg-green-500/15 text-green-400 border-green-500/30',
  intermediate: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  advanced: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
};

export default function ProfileHeader({ user }: Props) {
  const [showEdit, setShowEdit] = useState(false);

  return (
    <>
      <div className="bg-gym-card border border-gym-border rounded-2xl p-6 shadow-card">
        {/* Background gradient */}
        <div className="h-24 rounded-xl bg-gradient-to-r from-orange-500/20 via-gym-elevated to-cyan-500/20 -mx-1 mb-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(249,115,22,0.2),transparent)]" />
        </div>

        {/* Avatar + info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-14 px-2">
          <div className="ring-4 ring-gym-card rounded-full">
            <Avatar src={user.avatarUrl} name={user.name} size="xl" />
          </div>
          <div className="flex-1 mt-2 sm:mt-0 sm:pb-1">
            <h1 className="text-xl font-bold text-white">{user.name}</h1>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <Badge className={EXPERIENCE_COLORS[user.experienceLevel]}>
                {EXPERIENCE_LABELS[user.experienceLevel]}
              </Badge>
              <span className="text-xs text-zinc-500 flex items-center gap-1">
                <Calendar size={11} />
                Desde {new Date(user.joinedAt).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowEdit(true)}>
            <Edit2 size={14} /> Editar perfil
          </Button>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="text-sm text-zinc-400 mt-4 px-2 leading-relaxed">{user.bio}</p>
        )}

        {/* Goals */}
        {user.fitnessGoals.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 px-2">
            {user.fitnessGoals.map((g) => (
              <Badge key={g} className="bg-orange-500/10 text-orange-400 border-orange-500/20">
                {GOAL_LABELS[g]}
              </Badge>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gym-border">
          {[
            { label: 'Metas', value: user.objectives.length },
            { label: 'Logros', value: user.achievements.length },
            { label: 'Objetivos activos', value: user.objectives.filter((o) => !o.completedAt).length },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-display text-white">{value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <EditProfileModal isOpen={showEdit} onClose={() => setShowEdit(false)} />
    </>
  );
}
