import React from 'react';
import LoginForm from '@/components/auth/LoginForm';
import { Dumbbell } from 'lucide-react';

export const metadata = { title: 'Iniciar sesión — GimWeb' };

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gym-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-orange-500/20 via-gym-surface to-gym-bg items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15),transparent_70%)]" />
        <div className="relative text-center">
          <div className="inline-flex p-4 rounded-2xl bg-orange-500/20 border border-orange-500/30 mb-6">
            <Dumbbell size={40} className="text-orange-400" />
          </div>
          <h2 className="font-display tracking-widest text-5xl text-white mb-4">BIENVENIDO<br />DE VUELTA</h2>
          <p className="text-zinc-400 text-base max-w-xs mx-auto leading-relaxed">Tu comunidad y tus metas te están esperando. Vuelve a conectar con tu mejor versión.</p>
          <div className="grid grid-cols-3 gap-6 mt-12">
            {[['12K+', 'Miembros'], ['200+', 'Trainers'], ['98%', 'Satisfacción']].map(([n, l]) => (
              <div key={l} className="text-center">
                <p className="text-2xl font-display text-white">{n}</p>
                <p className="text-xs text-zinc-500 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500">
              <Dumbbell size={20} className="text-white" />
            </div>
            <span className="text-xl font-display tracking-widest text-white">GimWeb</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Iniciar sesión</h1>
          <p className="text-sm text-zinc-500 mb-8">Ingresa tus credenciales para continuar.</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
