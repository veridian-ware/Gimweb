'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      router.push('/feed');
    } else {
      setError(result.error ?? 'Error al iniciar sesión.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Input
          label="Email"
          type="email"
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="relative">
        <Input
          label="Contraseña"
          type={showPwd ? 'text' : 'password'}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="button"
          onClick={() => setShowPwd(!showPwd)}
          className="absolute right-3 bottom-2.5 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full mt-2">
        Iniciar sesión
      </Button>

      <p className="text-center text-sm text-zinc-500">
        ¿No tienes cuenta?{' '}
        <Link href="/auth/register" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">
          Regístrate gratis
        </Link>
      </p>

      {/* Demo hint */}
      <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 px-4 py-3 text-xs text-cyan-400 text-center">
        <Mail size={12} className="inline mr-1" />
        <Lock size={12} className="inline mr-1" />
        Crea una cuenta nueva para probar la plataforma.
      </div>
    </form>
  );
}
