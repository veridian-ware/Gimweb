'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Post, Trainer, Comment, ToastMessage } from '@/types';
import { getItem, setItem, KEYS } from '@/lib/storage';
import { generateId } from '@/lib/utils';
import { SEED_POSTS, SEED_TRAINERS } from '@/lib/seed-data';

interface AppContextValue {
  posts: Post[];
  trainers: Trainer[];
  toasts: ToastMessage[];
  createPost: (post: Omit<Post, 'id' | 'createdAt' | 'likedByUserIds' | 'comments' | 'shareCount'>) => void;
  toggleLike: (postId: string, userId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'createdAt'>) => void;
  incrementShare: (postId: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const storedPosts = getItem<Post[]>(KEYS.POSTS);
    setPosts(storedPosts ?? SEED_POSTS);
    if (!storedPosts) setItem(KEYS.POSTS, SEED_POSTS);

    const storedTrainers = getItem<Trainer[]>(KEYS.TRAINERS);
    setTrainers(storedTrainers ?? SEED_TRAINERS);
    if (!storedTrainers) setItem(KEYS.TRAINERS, SEED_TRAINERS);
  }, []);

  function savePosts(updated: Post[]) {
    setPosts(updated);
    setItem(KEYS.POSTS, updated);
  }

  function createPost(postData: Omit<Post, 'id' | 'createdAt' | 'likedByUserIds' | 'comments' | 'shareCount'>) {
    const newPost: Post = {
      ...postData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      likedByUserIds: [],
      comments: [],
      shareCount: 0,
    };
    savePosts([newPost, ...posts]);
  }

  function toggleLike(postId: string, userId: string) {
    savePosts(posts.map((p) => {
      if (p.id !== postId) return p;
      const liked = p.likedByUserIds.includes(userId);
      return { ...p, likedByUserIds: liked ? p.likedByUserIds.filter((id) => id !== userId) : [...p.likedByUserIds, userId] };
    }));
  }

  function addComment(postId: string, commentData: Omit<Comment, 'id' | 'createdAt'>) {
    const comment: Comment = { ...commentData, id: generateId(), createdAt: new Date().toISOString() };
    savePosts(posts.map((p) => p.id === postId ? { ...p, comments: [...p.comments, comment] } : p));
  }

  function incrementShare(postId: string) {
    savePosts(posts.map((p) => p.id === postId ? { ...p, shareCount: p.shareCount + 1 } : p));
  }

  function addToast(toast: Omit<ToastMessage, 'id'>) {
    const id = generateId();
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => removeToast(id), toast.duration ?? 3500);
  }

  function removeToast(id: string) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <AppContext.Provider value={{ posts, trainers, toasts, createPost, toggleLike, addComment, incrementShare, addToast, removeToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
