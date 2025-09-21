'use server';

/**
 * @fileOverview A Genkit flow to generate recommendations for each asset type based on historical implementations.
 *
 * - assetTypeRecommendations - A function that generates asset type recommendations.
 * - AssetTypeRecommendationsInput - The input type for the assetTypeRecommendations function.
 * - AssetTypeRecommendationsOutput - The return type for the assetTypeRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssetTypeRecommendationsInputSchema = z.object({
  assetType: z
    .string()
    .describe('The type of asset for which recommendations are needed.'),
});

export type AssetTypeRecommendationsInput = z.infer<
  typeof AssetTypeRecommendationsInputSchema
>;

const AssetTypeRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'AI-generated recommendations for the specified asset type, based on successful historical implementations.'
    ),
});

export type AssetTypeRecommendationsOutput = z.infer<
  typeof AssetTypeRecommendationsOutputSchema
>;

export async function assetTypeRecommendations(
  input: AssetTypeRecommendationsInput
): Promise<AssetTypeRecommendationsOutput> {
  return assetTypeRecommendationsFlow(input);
}

const assetTypeRecommendationsPrompt = ai.definePrompt({
  name: 'assetTypeRecommendationsPrompt',
  input: {schema: AssetTypeRecommendationsInputSchema},
  output: {schema: AssetTypeRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides recommendations for different types of assets, based on their historical implementations.

  Given the asset type: {{{assetType}}}, provide a concise list of recommendations based on successful implementations.
  Consider factors like location, common problems, and solutions.
  Focus on practical advice that local government officials and community leaders can use to improve project effectiveness.
  Give the recommendations in a paragraph form.
  `,
});

const assetTypeRecommendationsFlow = ai.defineFlow(
  {
    name: 'assetTypeRecommendationsFlow',
    inputSchema: AssetTypeRecommendationsInputSchema,
    outputSchema: AssetTypeRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await assetTypeRecommendationsPrompt(input);
    return output!;
  }
);
