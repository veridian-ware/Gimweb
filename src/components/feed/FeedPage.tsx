'use client';

import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import PostCard from './PostCard';
import CreatePostModal from './CreatePostModal';
import type { PostCategory } from '@/types';
import { CATEGORY_LABELS } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const ALL_CATEGORIES: (PostCategory | 'all')[] = ['all', 'achievements', 'tips', 'motivation', 'nutrition'];

const CATEGORY_FILTER_COLORS: Record<string, string> = {
  all: 'bg-zinc-700/50 text-zinc-300 border-zinc-600',
  achievements: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  tips: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  motivation: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  nutrition: 'bg-green-500/20 text-green-400 border-green-500/30',
};

export default function FeedPage() {
  const { posts } = useApp();
  const { isAuthenticated } = useAuth();
  const [category, setCategory] = useState<PostCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showCount, setShowCount] = useState(10);

  const filtered = posts
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => !search || p.text.toLowerCase().includes(search.toLowerCase()) || p.authorName.toLowerCase().includes(search.toLowerCase()));

  const visible = filtered.slice(0, showCount);

  return (
    <div className="min-h-screen bg-gym-bg">
      <div className="mx-auto max-w-2xl px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-display tracking-wider text-white mb-1">COMUNIDAD</h1>
          <p className="text-sm text-zinc-500">Comparte, inspira y aprende con la comunidad GimWeb.</p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Buscar publicaciones..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-gym-card border border-gym-border text-sm text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`transition-all ${cat === category ? 'scale-105' : 'opacity-60 hover:opacity-90'}`}
            >
              <Badge className={CATEGORY_FILTER_COLORS[cat]}>
                {cat === 'all' ? 'Todos' : CATEGORY_LABELS[cat]}
              </Badge>
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {visible.length === 0 ? (
            <div className="text-center py-16 text-zinc-600">
              <Filter size={40} className="mx-auto mb-3 opacity-30" />
              <p>No hay publicaciones en esta categoría.</p>
            </div>
          ) : (
            visible.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>

        {filtered.length > showCount && (
          <div className="text-center mt-6">
            <Button variant="outline" onClick={() => setShowCount((c) => c + 10)}>
              Ver más publicaciones
            </Button>
          </div>
        )}
      </div>

      {/* FAB */}
      {isAuthenticated && (
        <button
          onClick={() => setShowModal(true)}
          className="fixed bottom-8 right-6 sm:right-8 h-14 w-14 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-glow-orange flex items-center justify-center transition-all hover:scale-110 z-30"
          aria-label="Nueva publicación"
        >
          <Plus size={24} />
        </button>
      )}

      <CreatePostModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
