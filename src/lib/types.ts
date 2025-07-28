import type { PersonalizedReflectionOutput, PersonalizedReflectionInput } from '@/ai/flows/generate-personalized-reflection';

export type JournalEntry = {
  id: string;
  date: Date;
  input: PersonalizedReflectionInput;
  reflection?: PersonalizedReflectionOutput;
};
