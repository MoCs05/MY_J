export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  experienceLevel: 'entry' | 'mid' | 'senior';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requiredSkills: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;
  matchScore?: number;
}

export interface UserProfile {
  savedJobs: string[];
  appliedJobs: string[];
  skills: string[];
}
