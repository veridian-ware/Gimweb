'use client';

import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { ToastMessage } from '@/types';

const icons = {
  success: <CheckCircle size={18} className="text-green-400" />,
  error: <XCircle size={18} className="text-red-400" />,
  warning: <AlertTriangle size={18} className="text-yellow-400" />,
  info: <Info size={18} className="text-cyan-400" />,
};

const borders = {
  success: 'border-green-500/30',
  error: 'border-red-500/30',
  warning: 'border-yellow-500/30',
  info: 'border-cyan-500/30',
};

function ToastItem({ toast }: { toast: ToastMessage }) {
  const { removeToast } = useApp();
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-gym-card border ${borders[toast.type]} shadow-card animate-slide-up min-w-[280px] max-w-sm`}>
      {icons[toast.type]}
      <span className="flex-1 text-sm text-zinc-200">{toast.message}</span>
      <button onClick={() => removeToast(toast.id)} className="text-zinc-500 hover:text-white transition-colors">
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} />)}
    </div>
  );
}
