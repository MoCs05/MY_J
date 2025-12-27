import { useState } from 'react';
import { User, Mail, Briefcase, MapPin, Award, Plus, X } from 'lucide-react';
import type { UserProfile as UserProfileType } from '../types';

interface UserProfileProps {
  profile: UserProfileType;
  onProfileUpdate: (profile: UserProfileType) => void;
}

export function UserProfile({ profile, onProfileUpdate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);
  const [newSkill, setNewSkill] = useState('');
  const [newLocation, setNewLocation] = useState('');

  const handleSave = () => {
    onProfileUpdate(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !editedProfile.skills.includes(newSkill.trim())) {
      setEditedProfile({
        ...editedProfile,
        skills: [...editedProfile.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setEditedProfile({
      ...editedProfile,
      skills: editedProfile.skills.filter(s => s !== skill),
    });
  };

  const addLocation = () => {
    if (newLocation.trim() && !editedProfile.preferredLocations.includes(newLocation.trim())) {
      setEditedProfile({
        ...editedProfile,
        preferredLocations: [...editedProfile.preferredLocations, newLocation.trim()],
      });
      setNewLocation('');
    }
  };

  const removeLocation = (location: string) => {
    setEditedProfile({
      ...editedProfile,
      preferredLocations: editedProfile.preferredLocations.filter(l => l !== location),
    });
  };

  const toggleJobType = (jobType: 'full-time' | 'part-time' | 'contract' | 'remote') => {
    const newJobTypes = editedProfile.preferredJobTypes.includes(jobType)
      ? editedProfile.preferredJobTypes.filter(t => t !== jobType)
      : [...editedProfile.preferredJobTypes, jobType];
    setEditedProfile({
      ...editedProfile,
      preferredJobTypes: newJobTypes,
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl">Your Profile</h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Name"
                  />
                  <input
                    type="text"
                    value={editedProfile.title}
                    onChange={(e) => setEditedProfile({ ...editedProfile, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Job Title"
                  />
                </div>
              ) : (
                <>
                  <h2 className="text-xl mb-1">{profile.name}</h2>
                  <p className="text-gray-600">{profile.title}</p>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900">{profile.email}</p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Award className="w-4 h-4" />
                Experience Level
              </label>
              {isEditing ? (
                <select
                  value={editedProfile.experienceLevel}
                  onChange={(e) => setEditedProfile({ 
                    ...editedProfile, 
                    experienceLevel: e.target.value as 'entry' | 'mid' | 'senior'
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="entry">Entry Level</option>
                  <option value="mid">Mid Level</option>
                  <option value="senior">Senior Level</option>
                </select>
              ) : (
                <p className="text-gray-900 capitalize">{profile.experienceLevel} Level</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <Briefcase className="w-4 h-4" />
              Skills
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {(isEditing ? editedProfile : profile).skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm flex items-center gap-2"
                >
                  {skill}
                  {isEditing && (
                    <button
                      onClick={() => removeSkill(skill)}
                      className="hover:text-blue-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Add a skill"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <MapPin className="w-4 h-4" />
              Preferred Locations
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {(isEditing ? editedProfile : profile).preferredLocations.map((location, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm flex items-center gap-2"
                >
                  {location}
                  {isEditing && (
                    <button
                      onClick={() => removeLocation(location)}
                      className="hover:text-green-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addLocation()}
                  placeholder="Add a location"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={addLocation}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <Briefcase className="w-4 h-4" />
              Preferred Job Types
            </label>
            <div className="flex flex-wrap gap-2">
              {(['full-time', 'part-time', 'contract', 'remote'] as const).map((jobType) => (
                <button
                  key={jobType}
                  onClick={() => isEditing && toggleJobType(jobType)}
                  disabled={!isEditing}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    (isEditing ? editedProfile : profile).preferredJobTypes.includes(jobType)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700'
                  } ${isEditing ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
                >
                  {jobType.charAt(0).toUpperCase() + jobType.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
