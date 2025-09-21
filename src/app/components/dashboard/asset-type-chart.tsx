'use client';
import { useMemo, useState, useTransition } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { getAssetTypeRecommendations } from '@/actions/get-recommendations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

interface AssetTypeChartProps {
  assets: Asset[];
}

export function AssetTypeChart({ assets }: AssetTypeChartProps) {
  const [isPending, startTransition] = useTransition();
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const data = useMemo(() => {
    const typeCounts = assets.reduce((acc, asset) => {
      acc[asset.asset_type] = (acc[asset.asset_type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(typeCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [assets]);

  const handleBarClick = (data: any) => {
    if (data && data.name) {
      setSelectedAsset(data.name);
      setIsDialogOpen(true);
      setRecommendation(null);
      startTransition(async () => {
        const result = await getAssetTypeRecommendations(data.name);
        setRecommendation(result);
      });
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Asset Type Distribution</CardTitle>
          <CardDescription>Click on a bar to get AI-powered recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-[400px] w-full">
            <ResponsiveContainer>
              <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} interval={0} />
                <ChartTooltip
                  cursor={{ fill: 'hsl(var(--accent) / 0.3)' }}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} onClick={handleBarClick} style={{cursor: 'pointer'}}/>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>AI Recommendations for <span className="text-primary">{selectedAsset}</span></DialogTitle>
            <DialogDescription>
              Based on historical implementations and best practices.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm">
            {isPending || recommendation === null ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : (
              <p className="leading-relaxed">{recommendation}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
