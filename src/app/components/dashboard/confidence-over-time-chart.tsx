'use client';
import { useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ConfidenceOverTimeChartProps {
  assets: Asset[];
}

export function ConfidenceOverTimeChart({ assets }: ConfidenceOverTimeChartProps) {
  const data = useMemo(() => {
    return assets
      .filter(asset => asset.status === 'seasonal')
      .map(asset => ({
        date: new Date(asset.last_survey_date).getTime(),
        confidence: asset.confidence_score,
      }))
      .sort((a, b) => a.date - b.date)
      .map(item => ({
        ...item,
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      }));
  }, [assets]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Confidence Score Tracking</CardTitle>
        <CardDescription>Confidence scores of seasonal assets over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          {data.length > 0 ? (
            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0.8, 1]} tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  borderColor: 'hsl(var(--border))',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="confidence" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              No seasonal assets found in the current selection.
            </div>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
