import { TrendingUp, BookOpen, Award, Target, Video, FileText } from 'lucide-react';

export function CareerImprovePage() {
  const courses = [
    {
      title: 'Advanced React Development',
      level: 'Advanced',
      duration: '8 weeks',
      students: 1250,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Leadership & Management',
      level: 'Intermediate',
      duration: '6 weeks',
      students: 890,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Data Science Fundamentals',
      level: 'Beginner',
      duration: '10 weeks',
      students: 2100,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'UI/UX Design Masterclass',
      level: 'Intermediate',
      duration: '7 weeks',
      students: 1560,
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const resources = [
    { icon: Video, title: 'Video Tutorials', count: '500+' },
    { icon: FileText, title: 'Articles & Guides', count: '1200+' },
    { icon: BookOpen, title: 'E-Books', count: '150+' },
    { icon: Award, title: 'Certifications', count: '50+' },
  ];

  return (
    <div>
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl shadow-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Career Improvement
            </h1>
            <p className="text-gray-600">Invest in yourself and grow your skills</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div key={index} className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl text-center">
                <Icon className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-1">{resource.title}</p>
                <p className="text-xl text-purple-600">{resource.count}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl mb-4">Featured Courses</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-[1.02] border border-gray-100"
          >
            <div className={`h-2 bg-gradient-to-r ${course.gradient}`}></div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.gradient} flex items-center justify-center shadow-lg`}>
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm">
                  {course.level}
                </span>
              </div>

              <h3 className="text-xl mb-4">{course.title}</h3>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Target className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  <span>{course.students} students</span>
                </div>
              </div>

              <button className={`w-full py-3 rounded-xl text-white bg-gradient-to-r ${course.gradient} shadow-md hover:shadow-xl transition-all hover:scale-[1.02]`}>
                Enroll Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
