'use server';

/**
 * @fileOverview Flow for generating realistic-looking social media profiles.
 *
 * - generateRealisticProfile - A function that generates realistic social media profiles.
 * - GenerateRealisticProfileInput - The input type for the generateRealisticProfile function.
 * - GenerateRealisticProfileOutput - The return type for the generateRealisticProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRealisticProfileInputSchema = z.object({
  name: z.string().describe('The name for the profile.'),
  bio: z.string().describe('A short biography for the profile.'),
  interests: z.string().describe('A list of interests for the profile.'),
});
export type GenerateRealisticProfileInput = z.infer<typeof GenerateRealisticProfileInputSchema>;

const GenerateRealisticProfileOutputSchema = z.object({
  profileDetails: z.string().describe('The generated profile details, including name, bio, and interests.'),
});
export type GenerateRealisticProfileOutput = z.infer<typeof GenerateRealisticProfileOutputSchema>;

export async function generateRealisticProfile(input: GenerateRealisticProfileInput): Promise<GenerateRealisticProfileOutput> {
  return generateRealisticProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRealisticProfilePrompt',
  input: {schema: GenerateRealisticProfileInputSchema},
  output: {schema: GenerateRealisticProfileOutputSchema},
  prompt: `You are an AI assistant specialized in creating realistic social media profiles. Generate a profile based on the following information:

Name: {{{name}}}
Bio: {{{bio}}}
Interests: {{{interests}}}

Create a detailed profile description.`,
});

const generateRealisticProfileFlow = ai.defineFlow(
  {
    name: 'generateRealisticProfileFlow',
    inputSchema: GenerateRealisticProfileInputSchema,
    outputSchema: GenerateRealisticProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
