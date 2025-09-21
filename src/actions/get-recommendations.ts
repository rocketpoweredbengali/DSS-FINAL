
'use server';

import { assetTypeRecommendations } from '@/ai/flows/asset-type-recommendations';

export async function getAssetTypeRecommendations(assetType: string) {
  try {
    if (!assetType || assetType === 'all') {
      return 'Please select a specific asset type to get recommendations.';
    }
    const result = await assetTypeRecommendations({ assetType });
    return result.recommendations;
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return 'Could not fetch recommendations at this time. Please try again later.';
  }
}
