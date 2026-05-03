'use client';

import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import CommentSection from './CommentSection';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { formatDate, CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/utils';
import type { Post } from '@/types';

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  const { toggleLike, incrementShare, addToast } = useApp();
  const { currentUser, isAuthenticated } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [imgError, setImgError] = useState(false);

  const liked = isAuthenticated && currentUser ? post.likedByUserIds.includes(currentUser.id) : false;

  function handleLike() {
    if (!isAuthenticated || !currentUser) {
      addToast({ type: 'info', message: 'Inicia sesión para dar me gusta.' });
      return;
    }
    toggleLike(post.id, currentUser.id);
  }

  function handleShare() {
    incrementShare(post.id);
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    addToast({ type: 'success', message: 'Enlace copiado al portapapeles.' });
  }

  return (
    <article className="bg-gym-card border border-gym-border rounded-2xl overflow-hidden shadow-card hover:border-zinc-700 transition-colors animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar src={post.authorAvatarUrl} name={post.authorName} size="md" />
          <div>
            <p className="text-sm font-semibold text-white">{post.authorName}</p>
            <p className="text-xs text-zinc-500">{formatDate(post.createdAt)}</p>
          </div>
        </div>
        <Badge className={CATEGORY_COLORS[post.category]}>{CATEGORY_LABELS[post.category]}</Badge>
      </div>

      {/* Text */}
      <div className="px-4 pb-3">
        <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">{post.text}</p>
      </div>

      {/* Image */}
      {post.imageUrl && !imgError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.imageUrl}
          alt="Imagen del post"
          onError={() => setImgError(true)}
          className="w-full max-h-96 object-cover"
        />
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 px-4 py-3 border-t border-gym-border">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all
            ${liked ? 'text-red-400 bg-red-500/10' : 'text-zinc-500 hover:text-red-400 hover:bg-red-500/10'}`}
        >
          <Heart size={16} className={liked ? 'fill-red-400' : ''} />
          <span>{post.likedByUserIds.length}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-zinc-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all"
        >
          <MessageCircle size={16} />
          <span>{post.comments.length}</span>
          {showComments ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-zinc-500 hover:text-orange-400 hover:bg-orange-500/10 transition-all ml-auto"
        >
          <Share2 size={16} />
          <span className="text-xs">{post.shareCount > 0 ? post.shareCount : ''}</span>
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="px-4 pb-4">
          <CommentSection postId={post.id} comments={post.comments} />
        </div>
      )}
    </article>
  );
}
