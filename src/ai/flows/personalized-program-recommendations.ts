'use server';

/**
 * @fileOverview A personalized program recommendation AI agent.
 *
 * - getPersonalizedProgramRecommendations - A function that returns personalized program recommendations.
 * - PersonalizedProgramRecommendationsInput - The input type for the getPersonalizedProgramRecommendations function.
 * - PersonalizedProgramRecommendationsOutput - The return type for the getPersonalizedProgramRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProgramRecommendationsInputSchema = z.object({
  background: z
    .string()
    .describe('The student background, education and professional experience.'),
  interests: z.string().describe('The student interests and preferred subjects.'),
  careerGoals: z.string().describe('The student career goals.'),
});
export type PersonalizedProgramRecommendationsInput = z.infer<
  typeof PersonalizedProgramRecommendationsInputSchema
>;

const PersonalizedProgramRecommendationsOutputSchema = z.object({
  programRecommendations: z
    .array(z.string())
    .describe('The list of personalized program recommendations.'),
  reasoning: z.string().describe('The reasoning for the program recommendations.'),
});
export type PersonalizedProgramRecommendationsOutput = z.infer<
  typeof PersonalizedProgramRecommendationsOutputSchema
>;

export async function getPersonalizedProgramRecommendations(
  input: PersonalizedProgramRecommendationsInput
): Promise<PersonalizedProgramRecommendationsOutput> {
  return personalizedProgramRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProgramRecommendationsPrompt',
  input: {schema: PersonalizedProgramRecommendationsInputSchema},
  output: {schema: PersonalizedProgramRecommendationsOutputSchema},
  prompt: `You are an expert academic advisor who provides personalized program recommendations to prospective students based on their background, interests, and career goals.

  Provide a list of programs that best fit the student's needs and explain the reasoning for the recommendations.

  Student Background: {{{background}}}
  Student Interests: {{{interests}}}
  Student Career Goals: {{{careerGoals}}}
  `,
});

const personalizedProgramRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProgramRecommendationsFlow',
    inputSchema: PersonalizedProgramRecommendationsInputSchema,
    outputSchema: PersonalizedProgramRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
