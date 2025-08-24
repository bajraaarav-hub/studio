'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized reflections based on user journal entries and health data.
 *
 * - generatePersonalizedReflection - A function that generates personalized reflections and insights.
 * - PersonalizedReflectionInput - The input type for the generatePersonalizedReflection function.
 * - PersonalizedReflectionOutput - The return type for the generatePersonalizedReflection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedReflectionInputSchema = z.object({
  mood: z.string().describe('The mood or emotion tagged in the journal entry.'),
  bloodPressure: z.string().describe('The blood pressure recorded in the journal entry.'),
  oxygenLevel: z.number().describe('The oxygen level recorded in the journal entry.'),
  cholesterolLevel: z.number().describe('The cholesterol level recorded in the journal entry.'),
  heartRate: z.number().describe('The heart rate recorded in the journal entry.'),
  journalEntry: z.string().describe('The user journal entry.'),
  relationshipThoughts: z.string().optional().describe('The user\'s thoughts about their relationships.'),
});
export type PersonalizedReflectionInput = z.infer<typeof PersonalizedReflectionInputSchema>;

const PersonalizedReflectionOutputSchema = z.object({
  reflection: z.string().describe('The AI-generated personalized reflection and insights.'),
  stressLevel: z.number().describe('A stress level stat from 1-100 based on journal entry and health data.'),
});
export type PersonalizedReflectionOutput = z.infer<typeof PersonalizedReflectionOutputSchema>;

export async function generatePersonalizedReflection(input: PersonalizedReflectionInput): Promise<PersonalizedReflectionOutput> {
  return generatePersonalizedReflectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedReflectionPrompt',
  input: {schema: PersonalizedReflectionInputSchema},
  output: {schema: PersonalizedReflectionOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized reflections and insights based on user journal entries and health data.

  Analyze the following information to generate a thoughtful and supportive reflection. Also give a single number stat of the user's stress level from 1-100 based on the information provided.

  Mood/Emotion: {{{mood}}}
  Blood Pressure: {{{bloodPressure}}}
  Oxygen Level: {{{oxygenLevel}}}
  Cholesterol Level: {{{cholesterolLevel}}}
  Heart Rate: {{{heartRate}}}
  Journal Entry: {{{journalEntry}}}
  {{#if relationshipThoughts}}
  Relationship Thoughts: {{{relationshipThoughts}}}

  Based on all the information, provide a holistic reflection. If relationship thoughts are provided, offer gentle, constructive advice or observations on it.
  {{/if}}

  Reflection:`,
});

const generatePersonalizedReflectionFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedReflectionFlow',
    inputSchema: PersonalizedReflectionInputSchema,
    outputSchema: PersonalizedReflectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
