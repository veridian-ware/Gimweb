import React from 'react';
import RegisterForm from '@/components/auth/RegisterForm';
import { Dumbbell } from 'lucide-react';

export const metadata = { title: 'Crear cuenta — GimWeb' };

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gym-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-cyan-500/10 via-gym-surface to-gym-bg items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent_70%)]" />
        <div className="relative text-center">
          <div className="inline-flex p-4 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 mb-6">
            <Dumbbell size={40} className="text-cyan-400" />
          </div>
          <h2 className="font-display tracking-widest text-5xl text-white mb-4">COMIENZA<br />TU VIAJE</h2>
          <p className="text-zinc-400 text-base max-w-xs mx-auto leading-relaxed">Define tus metas, únete a la comunidad y transforma tu vida. Todo empieza aquí.</p>
          <div className="mt-12 space-y-4 text-left max-w-xs mx-auto">
            {['Define tus objetivos personales', 'Comparte tu progreso con la comunidad', 'Encuentra tu trainer ideal', 'Desbloquea logros y celebra tus hitos'].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-zinc-400">
                <div className="h-6 w-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-xs text-cyan-400 font-bold flex-shrink-0">{i + 1}</div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
              <Dumbbell size={20} className="text-white" />
            </div>
            <span className="text-xl font-display tracking-widest text-white">GimWeb</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Crear cuenta gratis</h1>
          <p className="text-sm text-zinc-500 mb-6">Solo toma 2 minutos. Sin tarjeta de crédito.</p>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
