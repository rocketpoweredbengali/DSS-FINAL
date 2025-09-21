'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { FiltersState } from "./dashboard";

interface FiltersProps {
  filters: FiltersState;
  setFilters: React.Dispatch<React.SetStateAction<FiltersState>>;
  options: {
    states: string[];
    districts: string[];
    asset_types: string[];
    funding_sources: string[];
  }
}

export function Filters({ filters, setFilters, options }: FiltersProps) {

  const handleStateChange = (value: string) => {
    setFilters(prev => ({...prev, state: value, district: 'all' }));
  }

  const handleDistrictChange = (value: string) => {
    setFilters(prev => ({...prev, district: value }));
  }

  const handleAssetTypeChange = (value: string) => {
    setFilters(prev => ({...prev, asset_type: value }));
  }

  const handleFundingSourceChange = (value: string) => {
    setFilters(prev => ({...prev, funding_source: value }));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Select onValueChange={handleStateChange} value={filters.state}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="State" />
            </SelectTrigger>
            <SelectContent>
              {options.states.map(state => (
                <SelectItem key={state} value={state}>{state === 'all' ? 'All States' : state}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={handleDistrictChange} value={filters.district}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="District" />
            </SelectTrigger>
            <SelectContent>
              {options.districts.map(district => (
                <SelectItem key={district} value={district}>{district === 'all' ? 'All Districts' : district}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select onValueChange={handleAssetTypeChange} value={filters.asset_type}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Asset Type" />
            </SelectTrigger>
            <SelectContent>
              {options.asset_types.map(type => (
                <SelectItem key={type} value={type}>{type === 'all' ? 'All Asset Types' : type}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={handleFundingSourceChange} value={filters.funding_source}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Funding Source" />
            </SelectTrigger>
            <SelectContent>
              {options.funding_sources.map(source => (
                <SelectItem key={source} value={source}>{source === 'all' ? 'All Funding Sources' : source}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
