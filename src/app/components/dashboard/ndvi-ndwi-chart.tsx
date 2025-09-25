'use client';

import { useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';

interface NdviNdwiChartProps {
  assets: Asset[];
}

export function NdviNdwiChart({ assets }: NdviNdwiChartProps) {
  const data = useMemo(() => {
    const groupedData = assets.reduce((acc, asset) => {
      if (!acc[asset.asset_type]) {
        acc[asset.asset_type] = { count: 0, totalNdvi: 0, totalNdwi: 0 };
      }
      acc[asset.asset_type].count++;
      acc[asset.asset_type].totalNdvi += asset.ndvi;
      acc[asset.asset_type].totalNdwi += asset.ndwi;
      return acc;
    }, {} as Record<string, { count: number; totalNdvi: number; totalNdwi: number }>);

    return Object.entries(groupedData).map(([name, values]) => ({
      name,
      avgNdvi: values.count > 0 ? (values.totalNdvi / values.count) : 0,
      avgNdwi: values.count > 0 ? (values.totalNdwi / values.count) : 0,
    })).sort((a,b) => b.avgNdvi - a.avgNdvi);
  }, [assets]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>NDVI & NDWI Analysis</CardTitle>
        <CardDescription>Average vegetation and water index by asset type.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-30} textAnchor="end" height={80}/>
            <YAxis />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
              }}
            />
            <Legend />
            <Bar dataKey="avgNdvi" name="Avg. NDVI" fill="hsl(var(--chart-1))" />
            <Bar dataKey="avgNdwi" name="Avg. NDWI" fill="hsl(var(--chart-2))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
