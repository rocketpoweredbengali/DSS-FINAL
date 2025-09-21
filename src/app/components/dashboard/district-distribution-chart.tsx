'use client';
import { useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface DistrictDistributionChartProps {
  assets: Asset[];
}

export function DistrictDistributionChart({ assets }: DistrictDistributionChartProps) {
  const data = useMemo(() => {
    const districtCounts = assets.reduce((acc, asset) => {
      acc[asset.district] = (acc[asset.district] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(districtCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [assets]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Distribution by District</CardTitle>
        <CardDescription>Number of assets in each district (Top 10 shown).</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[400px] w-full">
          <ResponsiveContainer>
            <BarChart data={data.slice(0, 10)} layout="vertical" margin={{ left: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} interval={0} />
              <ChartTooltip
                cursor={{ fill: 'hsl(var(--accent) / 0.3)' }}
                content={<ChartTooltipContent />}
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
