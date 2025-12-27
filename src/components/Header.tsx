import { Briefcase, User } from 'lucide-react';
import type { UserProfile } from '../types';

interface HeaderProps {
  currentView: 'jobs' | 'profile';
  onViewChange: (view: 'jobs' | 'profile') => void;
  userProfile: UserProfile;
}

export function Header({ currentView, onViewChange, userProfile }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl">JobMatch</h1>
              <p className="text-sm text-gray-600">Find your perfect role</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-2">
            <button
              onClick={() => onViewChange('jobs')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                currentView === 'jobs'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Browse Jobs
            </button>
            <button
              onClick={() => onViewChange('profile')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                currentView === 'profile'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <User className="w-4 h-4" />
              {userProfile.name}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
