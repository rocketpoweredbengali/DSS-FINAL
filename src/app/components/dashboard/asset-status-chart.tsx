'use client';
import { useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { Pie, PieChart, ResponsiveContainer } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

interface AssetStatusChartProps {
  assets: Asset[];
}

export function AssetStatusChart({ assets }: AssetStatusChartProps) {
  const data = useMemo(() => {
    const statusCounts = assets.reduce((acc, asset) => {
      acc[asset.status] = (acc[asset.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(statusCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [assets]);

  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    data.forEach((item, index) => {
      config[item.name] = {
        label: item.name.charAt(0).toUpperCase() + item.name.slice(1),
        color: `hsl(var(--chart-${(index % 5) + 1}))`,
      };
    });
    return config;
  }, [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Status Overview</CardTitle>
        <CardDescription>Distribution of assets by their current operational status.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <ResponsiveContainer>
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent nameKey="value" />} />
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={80} outerRadius={120} >
                {data.map((entry, index) => (
                  <g key={`cell-${index}`}>
                     <path
                      d={entry.path}
                      fill={chartConfig[entry.name]?.color}
                      stroke={chartConfig[entry.name]?.color}
                    />
                  </g>
                ))}
              </Pie>
              <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
