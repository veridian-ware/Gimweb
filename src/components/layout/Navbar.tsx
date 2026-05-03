'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dumbbell, Users, ShoppingBag, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Avatar from '@/components/ui/Avatar';

const navLinks = [
  { href: '/feed', label: 'Comunidad', icon: <Users size={16} /> },
  { href: '/trainers', label: 'Trainers', icon: <ShoppingBag size={16} /> },
];

export default function Navbar() {
  const pathname = usePathname();
  const { currentUser, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setUserMenuOpen(false);
    window.location.href = '/';
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gym-border bg-gym-surface/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 group-hover:bg-orange-400 transition-colors shadow-glow-orange">
            <Dumbbell size={20} className="text-white" />
          </div>
          <span className="text-xl font-display tracking-widest text-white">GimWeb</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors
                ${pathname === link.href
                  ? 'text-orange-400 bg-orange-500/10'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated && currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-lg px-3 py-1.5 hover:bg-white/5 transition-colors"
              >
                <Avatar src={currentUser.avatarUrl} name={currentUser.name} size="sm" />
                <span className="text-sm font-medium text-zinc-200">{currentUser.name.split(' ')[0]}</span>
                <ChevronDown size={14} className="text-zinc-400" />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 rounded-xl border border-gym-border bg-gym-card shadow-card overflow-hidden">
                  <Link
                    href="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-3 text-sm text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <User size={15} />
                    Mi Perfil
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={15} />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3 py-2">
                Iniciar sesión
              </Link>
              <Link
                href="/auth/register"
                className="text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Crear cuenta
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gym-border bg-gym-surface px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${pathname === link.href ? 'text-orange-400 bg-orange-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
          <div className="border-t border-gym-border my-1 pt-2">
            {isAuthenticated && currentUser ? (
              <>
                <Link href="/profile" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                  <User size={15} /> Mi Perfil
                </Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors">
                  <LogOut size={15} /> Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">Iniciar sesión</Link>
                <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="block mt-1 px-3 py-2.5 rounded-lg text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 text-center transition-colors">Crear cuenta</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
