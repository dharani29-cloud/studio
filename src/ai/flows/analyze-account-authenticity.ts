// This is a server-side file.
'use server';

/**
 * @fileOverview Analyzes the authenticity of a social media account profile to identify patterns that might trigger fake account detection systems.
 *
 * - analyzeAccountAuthenticity - A function that analyzes the authenticity of a social media account.
 * - AnalyzeAccountAuthenticityInput - The input type for the analyzeAccountAuthenticity function.
 * - AnalyzeAccountAuthenticityOutput - The return type for the analyzeAccountAuthenticity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAccountAuthenticityInputSchema = z.object({
  profileDetails: z.string().describe('Detailed information about the social media account profile, including name, bio, posts, and interactions.'),
  behavioralPatterns: z.string().describe('Description of the account’s behavioral patterns, such as posting frequency, types of interactions, and network connections.'),
});

export type AnalyzeAccountAuthenticityInput = z.infer<typeof AnalyzeAccountAuthenticityInputSchema>;

const AnalyzeAccountAuthenticityOutputSchema = z.object({
  authenticityScore: z.number().describe('A score indicating the likelihood of the account being identified as fake.'),
  flaggedPatterns: z.array(z.string()).describe('Specific patterns identified that may trigger fake account detection systems.'),
  suggestedAdjustments: z.string().describe('Recommendations for adjusting the profile and behavior to improve realism and avoid detection.'),
});

export type AnalyzeAccountAuthenticityOutput = z.infer<typeof AnalyzeAccountAuthenticityOutputSchema>;

export async function analyzeAccountAuthenticity(input: AnalyzeAccountAuthenticityInput): Promise<AnalyzeAccountAuthenticityOutput> {
  return analyzeAccountAuthenticityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAccountAuthenticityPrompt',
  input: {
    schema: AnalyzeAccountAuthenticityInputSchema,
  },
  output: {
    schema: AnalyzeAccountAuthenticityOutputSchema,
  },
  prompt: `You are an AI-powered social media account authenticity analyst. Analyze the provided account profile details and behavioral patterns to determine the likelihood of the account being identified as fake. Provide an authenticity score, list any flagged patterns, and suggest adjustments to improve realism.

Account Profile Details: {{{profileDetails}}}
Behavioral Patterns: {{{behavioralPatterns}}}

Consider factors such as profile completeness, consistency of information, posting frequency, types of interactions, and network connections. Provide specific examples of flagged patterns and actionable suggestions for improvement.`,
});

const analyzeAccountAuthenticityFlow = ai.defineFlow(
  {
    name: 'analyzeAccountAuthenticityFlow',
    inputSchema: AnalyzeAccountAuthenticityInputSchema,
    outputSchema: AnalyzeAccountAuthenticityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
