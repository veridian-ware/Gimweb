import React from 'react';
import Avatar from '@/components/ui/Avatar';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'María González', goal: 'Perdí 15kg', text: 'GimWeb cambió completamente mi relación con el ejercicio. La comunidad me motivó en los momentos difíciles y mi trainer fue clave para lograr mis metas.', avatar: 'https://i.pravatar.cc/100?img=5', stars: 5 },
  { name: 'Juan Pablo Ruiz', goal: 'Ganó 8kg de músculo', text: 'Encontré al trainer perfecto para mí en el marketplace. En 6 meses conseguí el físico que siempre soñé. El contenido de la comunidad también es de altísimo nivel.', avatar: 'https://i.pravatar.cc/100?img=11', stars: 5 },
  { name: 'Lucía Herrera', goal: 'Completó su primera maratón', text: 'Usar GimWeb para fijar mis objetivos fue un game changer. El seguimiento de progreso me mantuvo enfocada durante los 4 meses de preparación.', avatar: 'https://i.pravatar.cc/100?img=9', stars: 5 },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-gym-surface/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="font-display tracking-wider text-5xl text-white mb-4">HISTORIAS REALES</h2>
          <p className="text-zinc-400">Personas que transformaron su vida con GimWeb.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl bg-gym-card border border-gym-border shadow-card">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={14} className="text-orange-400 fill-orange-400" />
                ))}
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <Avatar src={t.avatar} name={t.name} size="md" />
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-orange-400">{t.goal}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
