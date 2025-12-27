import { Briefcase, Filter, Grid, List } from 'lucide-react';
import { useState } from 'react';
import { mockJobs } from '../data/mockData';
import { JobOpportunities } from './JobOpportunities';

export function JobsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div>
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                All Jobs
              </h1>
              <p className="text-gray-600">{mockJobs.length} opportunities available</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition-all ${
                viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-xl transition-all ${
                viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      <JobOpportunities jobs={mockJobs} />
    </div>
  );
}
