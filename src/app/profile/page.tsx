'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import ProfileHeader from '@/components/profile/ProfileHeader';
import GoalsProgress from '@/components/profile/GoalsProgress';
import PostHistory from '@/components/profile/PostHistory';

export default function ProfilePage() {
  const { currentUser, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !currentUser) {
    return (
      <div className="min-h-screen bg-gym-bg flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gym-bg">
      <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
        <ProfileHeader user={currentUser} />
        <GoalsProgress />
        <PostHistory />
      </div>
    </div>
  );
}
