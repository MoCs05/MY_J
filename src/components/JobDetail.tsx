import { ArrowLeft, MapPin, Briefcase, TrendingUp, DollarSign, Calendar, Bookmark, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import type { Job, UserProfile } from '../types';

interface JobDetailProps {
  job: Job;
  onBack: () => void;
  userProfile: UserProfile;
}

export function JobDetail({ job, onBack, userProfile }: JobDetailProps) {
  const [isSaved, setIsSaved] = useState(userProfile.savedJobs.includes(job.id));
  const [isApplied, setIsApplied] = useState(userProfile.appliedJobs.includes(job.id));

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-700 bg-green-50';
    if (score >= 60) return 'text-blue-700 bg-blue-50';
    if (score >= 40) return 'text-yellow-700 bg-yellow-50';
    return 'text-gray-700 bg-gray-50';
  };

  const matchingSkills = job.requiredSkills.filter(skill =>
    userProfile.skills.includes(skill)
  );
  const missingSkills = job.requiredSkills.filter(skill =>
    !userProfile.skills.includes(skill)
  );

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleApply = () => {
    setIsApplied(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to jobs
        </button>

        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl mb-2">{job.title}</h1>
            <p className="text-xl text-gray-600">{job.company}</p>
          </div>
          {job.matchScore !== undefined && (
            <div className={`px-4 py-2 rounded-full ${getMatchColor(job.matchScore)}`}>
              {job.matchScore}% Match
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            {job.location}
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)} Level
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            {job.salary.min.toLocaleString()}-{job.salary.max.toLocaleString()} {job.salary.currency}
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Posted {new Date(job.postedDate).toLocaleDateString()}
          </div>
        </div>

        <div className="flex gap-3">
          {isApplied ? (
            <button
              disabled
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Applied
            </button>
          ) : (
            <button
              onClick={handleApply}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Apply Now
            </button>
          )}
          <button
            onClick={handleSave}
            className={`px-6 py-3 rounded-lg border transition-colors flex items-center gap-2 ${
              isSaved
                ? 'bg-blue-50 border-blue-300 text-blue-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-lg mb-3">About the role</h2>
          <p className="text-gray-700 leading-relaxed">{job.description}</p>
        </div>

        <div>
          <h2 className="text-lg mb-3">Responsibilities</h2>
          <ul className="space-y-2">
            {job.responsibilities.map((responsibility, index) => (
              <li key={index} className="flex gap-2 text-gray-700">
                <span className="text-blue-600 mt-1">•</span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg mb-3">Required Skills</h2>
          <div className="space-y-3">
            {matchingSkills.length > 0 && (
              <div>
                <p className="text-sm text-green-700 mb-2">You have these skills:</p>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm border border-green-200"
                    >
                      <CheckCircle className="w-3 h-3 inline mr-1" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {missingSkills.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Skills to develop:</p>
                <div className="flex flex-wrap gap-2">
                  {missingSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-lg mb-3">Benefits</h2>
          <div className="flex flex-wrap gap-2">
            {job.benefits.map((benefit, index) => (
              <span
                key={index}
                className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm"
              >
                {benefit}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
