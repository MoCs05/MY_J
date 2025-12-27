import { MapPin, Briefcase, TrendingUp, DollarSign } from 'lucide-react';
import type { Job } from '../types';

interface JobListProps {
  jobs: Job[];
  onJobSelect: (job: Job) => void;
}

export function JobList({ jobs, onJobSelect }: JobListProps) {
  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-700 bg-green-50';
    if (score >= 60) return 'text-blue-700 bg-blue-50';
    if (score >= 40) return 'text-yellow-700 bg-yellow-50';
    return 'text-gray-700 bg-gray-50';
  };

  if (jobs.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg text-gray-600 mb-2">No jobs found</h3>
        <p className="text-gray-500">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg">
          {jobs.length} {jobs.length === 1 ? 'Job' : 'Jobs'} Found
        </h2>
        <p className="text-sm text-gray-600">Sorted by match score</p>
      </div>
      
      {jobs.map((job) => (
        <div
          key={job.id}
          onClick={() => onJobSelect(job)}
          className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer border border-gray-200 hover:border-blue-300"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg mb-1">{job.title}</h3>
              <p className="text-gray-600">{job.company}</p>
            </div>
            {job.matchScore !== undefined && (
              <div className={`px-3 py-1 rounded-full text-sm ${getMatchColor(job.matchScore)}`}>
                {job.matchScore}% Match
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {job.location}
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              {job.salary.min.toLocaleString()}-{job.salary.max.toLocaleString()} {job.salary.currency}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.slice(0, 5).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
              >
                {skill}
              </span>
            ))}
            {job.requiredSkills.length > 5 && (
              <span className="px-2 py-1 text-gray-500 text-sm">
                +{job.requiredSkills.length - 5} more
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
