import { User, Mail, Calendar, Briefcase, GraduationCap, Award, Lock, Edit2, Save, X, Plus, Trash2, Camera } from 'lucide-react';
import { useState } from 'react';

interface UserDetails {
  name: string;
  email: string;
  age: string;
  phone: string;
  location: string;
  bio: string;
  skills: string[];
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    year: string;
  }>;
}

export function AccountPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [userDetails, setUserDetails] = useState<UserDetails>({
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    age: '28',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate software developer with 5+ years of experience in building scalable web applications. Love working with modern technologies and solving complex problems.',
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker'],
    experience: [
      {
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        duration: '2022 - Present',
        description: 'Leading the frontend team in building modern web applications using React and TypeScript.',
      },
      {
        title: 'Frontend Developer',
        company: 'StartupXYZ',
        duration: '2020 - 2022',
        description: 'Developed and maintained multiple client-facing applications and internal tools.',
      },
    ],
    education: [
      {
        degree: 'Master of Computer Science',
        institution: 'Stanford University',
        year: '2020',
      },
      {
        degree: 'Bachelor of Software Engineering',
        institution: 'UC Berkeley',
        year: '2018',
      },
    ],
  });

  const [editedDetails, setEditedDetails] = useState(userDetails);
  const [newSkill, setNewSkill] = useState('');
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSave = () => {
    setUserDetails(editedDetails);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedDetails(userDetails);
    setIsEditing(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !editedDetails.skills.includes(newSkill.trim())) {
      setEditedDetails({
        ...editedDetails,
        skills: [...editedDetails.skills, newSkill.trim()],
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setEditedDetails({
      ...editedDetails,
      skills: editedDetails.skills.filter(s => s !== skill),
    });
  };

  const addExperience = () => {
    setEditedDetails({
      ...editedDetails,
      experience: [
        ...editedDetails.experience,
        { title: '', company: '', duration: '', description: '' },
      ],
    });
  };

  const updateExperience = (index: number, field: string, value: string) => {
    const newExperience = [...editedDetails.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setEditedDetails({ ...editedDetails, experience: newExperience });
  };

  const removeExperience = (index: number) => {
    setEditedDetails({
      ...editedDetails,
      experience: editedDetails.experience.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    setEditedDetails({
      ...editedDetails,
      education: [
        ...editedDetails.education,
        { degree: '', institution: '', year: '' },
      ],
    });
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const newEducation = [...editedDetails.education];
    newEducation[index] = { ...newEducation[index], [field]: value };
    setEditedDetails({ ...editedDetails, education: newEducation });
  };

  const removeEducation = (index: number) => {
    setEditedDetails({
      ...editedDetails,
      education: editedDetails.education.filter((_, i) => i !== index),
    });
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (passwordData.newPassword.length < 8) {
      alert('Password must be at least 8 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPasswordModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Card */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-6 border border-gray-100">
        <div className="h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 relative">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute -bottom-16 left-8 flex items-end gap-6">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl bg-white p-2 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-4xl">
                  {userDetails.name.charAt(0)}
                </div>
              </div>
              {isEditing && (
                <button className="absolute bottom-2 right-2 p-2 bg-white rounded-full shadow-lg hover:scale-110 transition-transform">
                  <Camera className="w-4 h-4 text-purple-600" />
                </button>
              )}
            </div>
          </div>
        </div>
        
        <div className="pt-20 pb-6 px-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4 max-w-2xl">
                  <input
                    type="text"
                    value={editedDetails.name}
                    onChange={(e) => setEditedDetails({ ...editedDetails, name: e.target.value })}
                    className="w-full px-4 py-2 text-2xl border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
                  />
                  <textarea
                    value={editedDetails.bio}
                    onChange={(e) => setEditedDetails({ ...editedDetails, bio: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none resize-none"
                  />
                </div>
              ) : (
                <>
                  <h1 className="text-3xl mb-2">{userDetails.name}</h1>
                  <p className="text-gray-600 max-w-2xl">{userDetails.bio}</p>
                </>
              )}
            </div>
            
            {!isEditing ? (
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Change Password
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg">
            <User className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Personal Information
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Mail className="w-4 h-4" />
              Email Address
            </label>
            {isEditing ? (
              <input
                type="email"
                value={editedDetails.email}
                onChange={(e) => setEditedDetails({ ...editedDetails, email: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{userDetails.email}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Calendar className="w-4 h-4" />
              Age
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editedDetails.age}
                onChange={(e) => setEditedDetails({ ...editedDetails, age: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{userDetails.age} years old</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <Mail className="w-4 h-4" />
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={editedDetails.phone}
                onChange={(e) => setEditedDetails({ ...editedDetails, phone: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{userDetails.phone}</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <User className="w-4 h-4" />
              Location
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editedDetails.location}
                onChange={(e) => setEditedDetails({ ...editedDetails, location: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
              />
            ) : (
              <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{userDetails.location}</p>
            )}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl shadow-lg">
            <Award className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 mb-4">
          {(isEditing ? editedDetails : userDetails).skills.map((skill, index) => (
            <div
              key={index}
              className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-md flex items-center gap-2 group hover:shadow-lg transition-all"
            >
              <span>{skill}</span>
              {isEditing && (
                <button
                  onClick={() => removeSkill(skill)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              placeholder="Add a new skill"
              className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none"
            />
            <button
              onClick={addSkill}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Skill
            </button>
          </div>
        )}
      </div>

      {/* Experience */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl shadow-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Work Experience
            </h2>
          </div>
          {isEditing && (
            <button
              onClick={addExperience}
              className="px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Experience
            </button>
          )}
        </div>

        <div className="space-y-4">
          {(isEditing ? editedDetails : userDetails).experience.map((exp, index) => (
            <div key={index} className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-orange-100 relative">
              {isEditing && (
                <button
                  onClick={() => removeExperience(index)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-lg hover:bg-red-50 text-red-600 hover:scale-110 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateExperience(index, 'title', e.target.value)}
                    placeholder="Job Title"
                    className="w-full px-4 py-2 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                    placeholder="Company Name"
                    className="w-full px-4 py-2 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none"
                  />
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                    placeholder="Duration (e.g., 2020 - 2022)"
                    className="w-full px-4 py-2 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none"
                  />
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(index, 'description', e.target.value)}
                    placeholder="Description"
                    rows={2}
                    className="w-full px-4 py-2 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100 outline-none resize-none"
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-lg mb-1">{exp.title}</h3>
                  <p className="text-orange-600 mb-2">{exp.company}</p>
                  <p className="text-sm text-gray-600 mb-3">{exp.duration}</p>
                  <p className="text-gray-700">{exp.description}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl shadow-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Education
            </h2>
          </div>
          {isEditing && (
            <button
              onClick={addEducation}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all hover:scale-105 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Education
            </button>
          )}
        </div>

        <div className="space-y-4">
          {(isEditing ? editedDetails : userDetails).education.map((edu, index) => (
            <div key={index} className="p-6 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border-2 border-violet-100 relative">
              {isEditing && (
                <button
                  onClick={() => removeEducation(index)}
                  className="absolute top-4 right-4 p-2 bg-white rounded-lg hover:bg-red-50 text-red-600 hover:scale-110 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    placeholder="Degree"
                    className="w-full px-4 py-2 border-2 border-violet-200 rounded-xl focus:border-violet-500 focus:ring-4 focus:ring-violet-100 outline-none"
                  />
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                    placeholder="Institution"
                    className="w-full px-4 py-2 border-2 border-violet-200 rounded-xl focus:border-violet-500 focus:ring-4 focus:ring-violet-100 outline-none"
                  />
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => updateEducation(index, 'year', e.target.value)}
                    placeholder="Year"
                    className="w-full px-4 py-2 border-2 border-violet-200 rounded-xl focus:border-violet-500 focus:ring-4 focus:ring-violet-100 outline-none"
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-lg mb-1">{edu.degree}</h3>
                  <p className="text-violet-600 mb-2">{edu.institution}</p>
                  <p className="text-sm text-gray-600">{edu.year}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Change Password
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none"
                  placeholder="Confirm new password"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePasswordChange}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
