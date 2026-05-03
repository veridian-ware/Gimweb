function isClient(): boolean {
  return typeof window !== 'undefined';
}

export function getItem<T>(key: string): T | null {
  if (!isClient()) return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setItem<T>(key: string, value: T): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function removeItem(key: string): void {
  if (!isClient()) return;
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

export const KEYS = {
  USERS: 'gimweb_users',
  SESSION: 'gimweb_session',
  POSTS: 'gimweb_posts',
  TRAINERS: 'gimweb_trainers',
} as const;
