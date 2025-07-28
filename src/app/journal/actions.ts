'use server';

import { generatePersonalizedReflection, type PersonalizedReflectionInput } from '@/ai/flows/generate-personalized-reflection';

export async function getReflection(input: PersonalizedReflectionInput) {
  try {
    const result = await generatePersonalizedReflection(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to generate reflection: ${errorMessage}` };
  }
}
