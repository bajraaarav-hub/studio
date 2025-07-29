
import type { PersonalizedReflectionOutput, PersonalizedReflectionInput } from '@/ai/flows/generate-personalized-reflection';
import type { LucideIcon } from 'lucide-react';

export type JournalEntry = {
  id: string;
  date: Date;
  input: PersonalizedReflectionInput;
  reflection?: PersonalizedReflectionOutput;
};

export type ServiceAddon = {
    id: string;
    name: string;
    price: number;
    icon: LucideIcon;
    description: string;
};
