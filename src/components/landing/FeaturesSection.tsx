import React from 'react';
import { Target, Users, ShoppingBag, Trophy, Utensils, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: <Target size={28} />,
    title: 'Metas personalizadas',
    description: 'Define tus objetivos fitness con fechas y seguimiento de progreso. Desde perder peso hasta correr tu primera maratón.',
    color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  },
  {
    icon: <Users size={28} />,
    title: 'Comunidad activa',
    description: 'Comparte logros, consejos, recetas y motivación con miles de personas que comparten tu pasión por el fitness.',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: <ShoppingBag size={28} />,
    title: 'Trainers profesionales',
    description: 'Accede al marketplace de personal trainers certificados. Filtra por especialidad, precio y valoraciones.',
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: <Trophy size={28} />,
    title: 'Sistema de logros',
    description: 'Desbloquea badges y reconocimientos por cada hito que superes. Tu progreso, celebrado.',
    color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  },
  {
    icon: <Utensils size={28} />,
    title: 'Consejos de nutrición',
    description: 'Aprende de expertos y de la comunidad sobre alimentación deportiva, recetas y suplementación.',
    color: 'text-green-400 bg-green-500/10 border-green-500/20',
  },
  {
    icon: <TrendingUp size={28} />,
    title: 'Seguimiento de progreso',
    description: 'Visualiza tu evolución en el tiempo y mantente motivado con métricas claras de tu avance.',
    color: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-display tracking-wider text-5xl text-white mb-4">TODO LO QUE NECESITAS</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">Una plataforma diseñada para acompañarte en cada etapa de tu viaje fitness.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="group p-6 rounded-2xl bg-gym-card border border-gym-border hover:border-zinc-600 transition-all shadow-card hover:shadow-[0_8px_32px_rgba(0,0,0,0.7)]">
              <div className={`inline-flex p-3 rounded-xl border mb-4 ${f.color} group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
