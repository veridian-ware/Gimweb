'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import PostCard from '@/components/feed/PostCard';
import { FileText } from 'lucide-react';

export default function PostHistory() {
  const { posts } = useApp();
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const userPosts = posts.filter((p) => p.authorId === currentUser.id);

  return (
    <div className="bg-gym-card border border-gym-border rounded-2xl p-6 shadow-card">
      <h2 className="text-base font-bold text-white mb-5">Mis publicaciones ({userPosts.length})</h2>
      {userPosts.length === 0 ? (
        <div className="text-center py-10 text-zinc-600">
          <FileText size={36} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">Aún no has publicado nada.</p>
          <p className="text-xs mt-1 text-zinc-700">Ve a la comunidad y comparte tu primer post.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {userPosts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </div>
  );
}
