/**
 * Типи демо-даних. Кожен запис має isDemo: true,
 * а компоненти показують позначку «Приклад» за цим прапорцем.
 */
import type { photos } from './photos';

export type PhotoKey = keyof typeof photos;

export type FilterKey = 'all' | 'dogs' | 'cats' | 'treatment' | 'food' | 'sterilization';

export interface Fundraiser {
  slug: string;
  animalName: string;
  title: string;
  excerpt: string;
  animal: 'dog' | 'cat';
  /** Тема збору (для фільтрів, разом із видом тварини) */
  topic: 'treatment' | 'food' | 'sterilization';
  goal: number;   // грн
  raised: number; // грн
  daysLeft: number;
  urgent?: boolean;
  photo: PhotoKey;
  isDemo: true;
}

export interface RescueStory {
  name: string;
  animal: 'dog' | 'cat';
  title: string;
  summary: string;
  body?: string[];
  duration: string;
  photo: PhotoKey;
  isDemo: true;
}

export interface ReportRow {
  period: string;
  total: number;
  highlights: string;
  status: 'published' | 'in_review';
  isDemo: true;
}

export interface Allocation {
  label: string;
  amount: number;
  /** токен кольору для смуги */
  color: 'coral' | 'peach' | 'honey' | 'sage-light';
}
