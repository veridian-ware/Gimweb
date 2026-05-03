'use client';

import React, { useState } from 'react';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const sizes: Record<string, { container: string; text: string }> = {
  xs: { container: 'h-6 w-6', text: 'text-[10px]' },
  sm: { container: 'h-8 w-8', text: 'text-xs' },
  md: { container: 'h-10 w-10', text: 'text-sm' },
  lg: { container: 'h-14 w-14', text: 'text-base' },
  xl: { container: 'h-20 w-20', text: 'text-xl' },
};

function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

function getColor(name: string): string {
  const colors = ['bg-orange-500', 'bg-cyan-500', 'bg-purple-500', 'bg-green-500', 'bg-pink-500', 'bg-blue-500'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export default function Avatar({ src, name, size = 'md' }: AvatarProps) {
  const [error, setError] = useState(false);
  const { container, text } = sizes[size];

  if (src && !error) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        onError={() => setError(true)}
        className={`${container} rounded-full object-cover flex-shrink-0`}
      />
    );
  }

  return (
    <div className={`${container} ${getColor(name)} rounded-full flex items-center justify-center flex-shrink-0`}>
      <span className={`${text} font-bold text-white`}>{getInitials(name)}</span>
    </div>
  );
}
