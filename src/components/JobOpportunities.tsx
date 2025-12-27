import { MapPin, DollarSign, Clock, Bookmark, Heart, Building2, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import type { Job } from '../types';

interface JobOpportunitiesProps {
  jobs: Job[];
}

export function JobOpportunities({ jobs }: JobOpportunitiesProps) {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getGradient = (index: number) => {
    const gradients = [
      'from-purple-500 to-pink-500',
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-500',
      'from-orange-500 to-red-500',
      'from-violet-500 to-purple-500',
      'from-rose-500 to-pink-500',
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="mb-8">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl shadow-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Job Opportunities
              </h2>
              <p className="text-sm text-gray-600">Discover your next career move</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-all text-sm">
              Featured
            </button>
            <button className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all text-sm">
              Recent
            </button>
            <button className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all text-sm">
              Top Rated
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {jobs.slice(0, 6).map((job, index) => (
          <div
            key={job.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-[1.02] border border-gray-100"
          >
            {/* Header with gradient */}
            <div className={`h-2 bg-gradient-to-r ${getGradient(index)}`}></div>
            
            <div className="p-6">
              {/* Company Icon & Save Button */}
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${getGradient(index)} flex items-center justify-center shadow-lg`}>
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <button
                  onClick={() => toggleSave(job.id)}
                  className={`p-2.5 rounded-xl transition-all ${
                    savedJobs.includes(job.id)
                      ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-lg scale-110'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Job Title & Company */}
              <div className="mb-4">
                <h3 className="text-lg mb-1 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-pink-600 transition-all">
                  {job.title}
                </h3>
                <p className="text-gray-600">{job.company}</p>
              </div>

              {/* Job Details */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4 text-purple-500" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  <span>${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="capitalize">{job.type}</span>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs group-hover:bg-gradient-to-r group-hover:from-purple-100 group-hover:to-pink-100 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Apply Button */}
              <button className={`w-full py-3 rounded-xl text-white bg-gradient-to-r ${getGradient(index)} shadow-md hover:shadow-xl transition-all hover:scale-[1.02]`}>
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-8">
        <button className="px-8 py-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all text-gray-800 hover:scale-105">
          View All Opportunities
          <span className="ml-2">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
