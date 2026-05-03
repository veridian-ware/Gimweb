import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gym-bg via-zinc-900 to-gym-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.08),transparent_60%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }} />

      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-400 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
          La plataforma fitness más completa
        </div>

        {/* Headline */}
        <h1 className="font-display tracking-wider text-6xl sm:text-7xl lg:text-8xl text-white mb-6 leading-none">
          SUPERA TUS
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            LÍMITES
          </span>
          <br />
          CADA DÍA
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-zinc-400 mb-10 leading-relaxed">
          Define tus metas, únete a una comunidad apasionada y encuentra el personal trainer
          que te llevará al siguiente nivel. Todo en un solo lugar.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/auth/register"
            className="group flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-glow-orange hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] text-base"
          >
            Empieza gratis
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/feed"
            className="flex items-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-medium px-8 py-4 rounded-xl transition-colors text-base"
          >
            <Play size={16} />
            Ver comunidad
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {[['12K+', 'Miembros activos'], ['200+', 'Trainers certificados'], ['98%', 'Satisfacción']].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-display text-white">{num}</div>
              <div className="text-xs text-zinc-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
