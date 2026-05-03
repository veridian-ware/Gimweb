export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'ahora mismo';
  if (minutes < 60) return `hace ${minutes}m`;
  if (hours < 24) return `hace ${hours}h`;
  if (days < 7) return `hace ${days}d`;
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

export const GOAL_LABELS: Record<string, string> = {
  lose_weight: 'Perder peso',
  gain_muscle: 'Ganar músculo',
  endurance: 'Resistencia',
  flexibility: 'Flexibilidad',
  general_health: 'Salud general',
};

export const EXPERIENCE_LABELS: Record<string, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
};

export const CATEGORY_LABELS: Record<string, string> = {
  achievements: 'Logros',
  tips: 'Consejos',
  motivation: 'Motivación',
  nutrition: 'Nutrición',
};

export const SPECIALTY_LABELS: Record<string, string> = {
  weight_loss: 'Pérdida de peso',
  bodybuilding: 'Culturismo',
  crossfit: 'CrossFit',
  yoga: 'Yoga',
  nutrition: 'Nutrición',
  rehabilitation: 'Rehabilitación',
  cardio: 'Cardio',
  calisthenics: 'Calistenia',
};

export const CATEGORY_COLORS: Record<string, string> = {
  achievements: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  tips: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  motivation: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  nutrition: 'bg-green-500/20 text-green-400 border-green-500/30',
};
