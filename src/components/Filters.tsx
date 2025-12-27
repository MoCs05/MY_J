import { Search, MapPin, Briefcase, TrendingUp, DollarSign } from 'lucide-react';
import type { Filters as FiltersType } from '../types';

interface FiltersProps {
  filters: FiltersType;
  onFiltersChange: (filters: FiltersType) => void;
}

export function Filters({ filters, onFiltersChange }: FiltersProps) {
  const updateFilter = (key: keyof FiltersType, value: string | number) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
      <h2 className="text-lg">Filters</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2 text-gray-700">
            <Search className="w-4 h-4 inline mr-2" />
            Search
          </label>
          <input
            type="text"
            placeholder="Job title or company"
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-700">
            <MapPin className="w-4 h-4 inline mr-2" />
            Location
          </label>
          <input
            type="text"
            placeholder="City or state"
            value={filters.location}
            onChange={(e) => updateFilter('location', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-700">
            <Briefcase className="w-4 h-4 inline mr-2" />
            Job Type
          </label>
          <select
            value={filters.jobType}
            onChange={(e) => updateFilter('jobType', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-700">
            <TrendingUp className="w-4 h-4 inline mr-2" />
            Experience Level
          </label>
          <select
            value={filters.experienceLevel}
            onChange={(e) => updateFilter('experienceLevel', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Levels</option>
            <option value="entry">Entry Level</option>
            <option value="mid">Mid Level</option>
            <option value="senior">Senior Level</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-700">
            <DollarSign className="w-4 h-4 inline mr-2" />
            Minimum Salary: ${filters.salaryMin.toLocaleString()}
          </label>
          <input
            type="range"
            min="0"
            max="200000"
            step="10000"
            value={filters.salaryMin}
            onChange={(e) => updateFilter('salaryMin', parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <button
          onClick={() => onFiltersChange({
            search: '',
            location: '',
            jobType: 'all',
            experienceLevel: 'all',
            salaryMin: 0,
          })}
          className="w-full px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-300 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
