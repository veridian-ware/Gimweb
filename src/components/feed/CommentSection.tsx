'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/lib/utils';
import type { Comment } from '@/types';

interface Props {
  postId: string;
  comments: Comment[];
}

export default function CommentSection({ postId, comments }: Props) {
  const { addComment } = useApp();
  const { currentUser, isAuthenticated } = useAuth();
  const [text, setText] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !currentUser) return;
    addComment(postId, {
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatarUrl: currentUser.avatarUrl,
      text: text.trim(),
    });
    setText('');
  }

  return (
    <div className="border-t border-gym-border pt-3 mt-3 space-y-3">
      {comments.map((c) => (
        <div key={c.id} className="flex gap-2.5">
          <Avatar src={c.authorAvatarUrl} name={c.authorName} size="xs" />
          <div className="flex-1 bg-gym-elevated rounded-xl px-3 py-2">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-semibold text-white">{c.authorName}</span>
              <span className="text-[10px] text-zinc-600">{formatDate(c.createdAt)}</span>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">{c.text}</p>
          </div>
        </div>
      ))}

      {isAuthenticated && currentUser && (
        <form onSubmit={handleSubmit} className="flex gap-2 items-center">
          <Avatar src={currentUser.avatarUrl} name={currentUser.name} size="xs" />
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Escribe un comentario..."
              className="flex-1 rounded-full bg-gym-elevated border border-gym-border px-4 py-1.5 text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!text.trim()}
              className="p-1.5 rounded-full text-orange-500 hover:text-orange-400 disabled:opacity-30 transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
