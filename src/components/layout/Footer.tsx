import React from 'react';
import Link from 'next/link';
import { Dumbbell, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gym-border bg-gym-surface mt-20">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
                <Dumbbell size={20} className="text-white" />
              </div>
              <span className="text-xl font-display tracking-widest text-white">GimWeb</span>
            </div>
            <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
              La comunidad fitness donde alcanzas tus metas, conectas con personas como tú y encuentras el trainer perfecto.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <button key={i} className="p-2 rounded-lg text-zinc-500 hover:text-orange-400 hover:bg-orange-500/10 transition-colors">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Plataforma</h4>
            <ul className="space-y-2.5">
              {[['/', 'Inicio'], ['/feed', 'Comunidad'], ['/trainers', 'Trainers'], ['/auth/register', 'Registrarse']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-zinc-500 hover:text-orange-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Soporte</h4>
            <ul className="space-y-2.5">
              {['Preguntas frecuentes', 'Términos de uso', 'Privacidad', 'Contacto'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-zinc-500 hover:text-orange-400 transition-colors cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-gym-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-600">© 2025 GimWeb. Todos los derechos reservados.</p>
          <p className="text-xs text-zinc-600">Hecho con 💪 para la comunidad fitness</p>
        </div>
      </div>
    </footer>
  );
}
