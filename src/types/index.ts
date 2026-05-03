export type FitnessGoal =
  | 'lose_weight'
  | 'gain_muscle'
  | 'endurance'
  | 'flexibility'
  | 'general_health';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type PostCategory = 'achievements' | 'tips' | 'motivation' | 'nutrition';

export type TrainerSpecialty =
  | 'weight_loss'
  | 'bodybuilding'
  | 'crossfit'
  | 'yoga'
  | 'nutrition'
  | 'rehabilitation'
  | 'cardio'
  | 'calisthenics';

export interface PersonalObjective {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  completedAt?: string;
  progressPercent: number;
}

export interface Achievement {
  id: string;
  slug: string;
  label: string;
  description: string;
  iconName: string;
  unlockedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarUrl?: string;
  bio?: string;
  fitnessGoals: FitnessGoal[];
  experienceLevel: ExperienceLevel;
  objectives: PersonalObjective[];
  achievements: Achievement[];
  joinedAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl?: string;
  category: PostCategory;
  text: string;
  imageUrl?: string;
  likedByUserIds: string[];
  comments: Comment[];
  createdAt: string;
  shareCount: number;
}

export interface TrainerReview {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface Trainer {
  id: string;
  name: string;
  photoUrl: string;
  bio: string;
  specialties: TrainerSpecialty[];
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  reviews: TrainerReview[];
  contactEmail: string;
  yearsExperience: number;
  certifications: string[];
  available: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}
