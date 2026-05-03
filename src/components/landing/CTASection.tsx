import React from 'react';
import Link from 'next/link';
import { ArrowRight, Dumbbell } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <div className="relative rounded-3xl bg-gradient-to-br from-orange-500/20 via-gym-card to-gym-card border border-orange-500/20 p-12 overflow-hidden shadow-glow-orange">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.1),transparent_70%)]" />
          <div className="relative">
            <div className="inline-flex p-4 rounded-2xl bg-orange-500/20 border border-orange-500/30 mb-6">
              <Dumbbell size={32} className="text-orange-400" />
            </div>
            <h2 className="font-display tracking-wider text-5xl sm:text-6xl text-white mb-4">
              EMPIEZA HOY
            </h2>
            <p className="text-zinc-400 text-lg mb-8 max-w-md mx-auto">
              Tu mejor versión te está esperando. Únete gratis y da el primer paso hacia tus metas.
            </p>
            <Link
              href="/auth/register"
              className="group inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl text-base transition-all shadow-glow-orange hover:shadow-[0_0_40px_rgba(249,115,22,0.6)]"
            >
              Crear cuenta gratis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-xs text-zinc-600 mt-4">Sin tarjeta de crédito. Gratis para siempre.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
