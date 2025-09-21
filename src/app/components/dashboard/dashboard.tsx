'use client';
import { useState, useMemo } from 'react';
import type { Asset } from '@/lib/assets';
import { Filters } from './filters';
import { SummaryCards } from './summary-cards';
import { AssetTypeChart } from './asset-type-chart';
import { AssetStatusChart } from './asset-status-chart';
import { NdviNdwiChart } from './ndvi-ndwi-chart';
import { ConfidenceOverTimeChart } from './confidence-over-time-chart';
import { FundingSourceChart } from './funding-source-chart';
import { DistrictDistributionChart } from './district-distribution-chart';

export type FiltersState = {
  state: string;
  district: string;
  asset_type: string;
  funding_source: string;
};

export function Dashboard({ assets }: { assets: Asset[] }) {
  const [filters, setFilters] = useState<FiltersState>({
    state: 'all',
    district: 'all',
    asset_type: 'all',
    funding_source: 'all',
  });

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => {
      const stateMatch = filters.state === 'all' || asset.state === filters.state;
      const districtMatch = filters.district === 'all' || asset.district === filters.district;
      const assetTypeMatch = filters.asset_type === 'all' || asset.asset_type === filters.asset_type;
      const fundingSourceMatch = filters.funding_source === 'all' || asset.funding_source === filters.funding_source;
      return stateMatch && districtMatch && assetTypeMatch && fundingSourceMatch;
    });
  }, [assets, filters]);

  const filterOptions = useMemo(() => {
    const states = ['all', ...Array.from(new Set(assets.map(a => a.state)))];
    
    const relevantDistricts = filters.state === 'all' 
      ? assets 
      : assets.filter(a => a.state === filters.state);
    const districts = ['all', ...Array.from(new Set(relevantDistricts.map(a => a.district)))];
    
    const asset_types = ['all', ...Array.from(new Set(assets.map(a => a.asset_type)))];
    const funding_sources = ['all', ...Array.from(new Set(assets.map(a => a.funding_source)))];
    return { states, districts, asset_types, funding_sources };
  }, [assets, filters.state]);


  return (
    <div className="space-y-6">
      <Filters filters={filters} setFilters={setFilters} options={filterOptions} />
      <SummaryCards assets={filteredAssets} />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AssetTypeChart assets={filteredAssets} />
        <AssetStatusChart assets={filteredAssets} />
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <NdviNdwiChart assets={filteredAssets} />
        <ConfidenceOverTimeChart assets={filteredAssets} />
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <FundingSourceChart assets={filteredAssets} />
        <DistrictDistributionChart assets={filteredAssets} />
      </div>
    </div>
  );
}
