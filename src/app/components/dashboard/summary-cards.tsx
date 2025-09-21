'use client';
import { useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, AreaChart, Scaling, Shapes } from 'lucide-react';

interface SummaryCardsProps {
  assets: Asset[];
}

export function SummaryCards({ assets }: SummaryCardsProps) {
  const summaryStats = useMemo(() => {
    const totalAssets = assets.length;
    const totalArea = assets.reduce((sum, asset) => sum + asset.area_ha, 0);
    const averageArea = totalAssets > 0 ? totalArea / totalAssets : 0;
    const assetTypesCount = new Set(assets.map(asset => asset.asset_type)).size;

    return {
      totalAssets,
      totalArea: totalArea.toFixed(2),
      averageArea: averageArea.toFixed(2),
      assetTypesCount,
    };
  }, [assets]);

  const stats = [
    { title: 'Total Assets', value: summaryStats.totalAssets.toLocaleString(), icon: Package, description: 'Total number of assets in the current view.' },
    { title: 'Total Area', value: `${summaryStats.totalArea} ha`, icon: AreaChart, description: 'Total area covered by all assets.' },
    { title: 'Average Area', value: `${summaryStats.averageArea} ha`, icon: Scaling, description: 'Average area per asset.' },
    { title: 'Asset Types', value: summaryStats.assetTypesCount, icon: Shapes, description: 'Number of unique asset types.' },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
