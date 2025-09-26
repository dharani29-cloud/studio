// src/ai/flows/generate-diverse-avatars.ts
'use server';

/**
 * @fileOverview Generates diverse and convincing avatar images for social media profiles.
 *
 * - generateDiverseAvatars - A function that generates avatar images.
 * - GenerateDiverseAvatarsInput - The input type for the generateDiverseAvatars function.
 * - GenerateDiverseAvatarsOutput - The return type for the generateDiverseAvatars function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateDiverseAvatarsInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the desired avatar image.'),
});

export type GenerateDiverseAvatarsInput = z.infer<typeof GenerateDiverseAvatarsInputSchema>;

const GenerateDiverseAvatarsOutputSchema = z.object({
  avatarDataUri: z
    .string()
    .describe(
      'The generated avatar image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});

export type GenerateDiverseAvatarsOutput = z.infer<typeof GenerateDiverseAvatarsOutputSchema>;

export async function generateDiverseAvatars(input: GenerateDiverseAvatarsInput): Promise<GenerateDiverseAvatarsOutput> {
  return generateDiverseAvatarsFlow(input);
}

const generateDiverseAvatarsFlow = ai.defineFlow(
  {
    name: 'generateDiverseAvatarsFlow',
    inputSchema: GenerateDiverseAvatarsInputSchema,
    outputSchema: GenerateDiverseAvatarsOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media) {
      throw new Error('No avatar image was generated.');
    }

    return {
      avatarDataUri: media.url,
    };
  }
);
