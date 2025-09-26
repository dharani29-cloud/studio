// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Simulates social media content creation for a given account.
 *
 * - simulateSocialMediaContent - A function that simulates the creation of social media content (text and images).
 * - SimulateSocialMediaContentInput - The input type for the simulateSocialMediaContent function.
 * - SimulateSocialMediaContentOutput - The return type for the simulateSocialMediaContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateSocialMediaContentInputSchema = z.object({
  accountProfile: z
    .string()
    .describe('A description of the social media account profile.'),
  contentTopic: z
    .string()
    .describe('The topic or theme for the social media content.'),
});
export type SimulateSocialMediaContentInput = z.infer<
  typeof SimulateSocialMediaContentInputSchema
>;

const SimulateSocialMediaContentOutputSchema = z.object({
  textPost: z
    .string()
    .describe('A generated text post for the social media account.'),
  imagePrompt: z
    .string()
    .describe(
      'A prompt for generating an image to accompany the text post.'
    ),
  imageDataUri: z
    .string()
    .optional()
    .describe(
      'The data URI of the generated image, if image generation is successful.'
    ),
});
export type SimulateSocialMediaContentOutput = z.infer<
  typeof SimulateSocialMediaContentOutputSchema
>;

export async function simulateSocialMediaContent(
  input: SimulateSocialMediaContentInput
): Promise<SimulateSocialMediaContentOutput> {
  return simulateSocialMediaContentFlow(input);
}

const simulateSocialMediaContentPrompt = ai.definePrompt({
  name: 'simulateSocialMediaContentPrompt',
  input: {schema: SimulateSocialMediaContentInputSchema},
  output: {schema: SimulateSocialMediaContentOutputSchema},
  prompt: `You are a social media manager responsible for creating engaging content for various accounts.

  Based on the account profile and content topic provided, generate a short, realistic social media post and a corresponding image prompt.

  Account Profile: {{{accountProfile}}}
  Content Topic: {{{contentTopic}}}

  Text Post:
  Image Prompt:`, // instruction to output both text and image, which can be further used by image generation tools.
});

const simulateSocialMediaContentFlow = ai.defineFlow(
  {
    name: 'simulateSocialMediaContentFlow',
    inputSchema: SimulateSocialMediaContentInputSchema,
    outputSchema: SimulateSocialMediaContentOutputSchema,
  },
  async input => {
    const {output} = await simulateSocialMediaContentPrompt(input);

    let imageDataUri = undefined;
    try {
      const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: output!.imagePrompt,
      });
      imageDataUri = media.url;
    } catch (error) {
      console.error('Error generating image:', error);
    }

    return {
      textPost: output!.textPost,
      imagePrompt: output!.imagePrompt,
      imageDataUri: imageDataUri,
    };
  }
);
