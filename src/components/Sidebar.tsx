import { Home, Briefcase, Building2, Users, TrendingUp, Sparkles, Crown } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: 'home' | 'jobs' | 'company' | 'community' | 'career' | 'account' | 'premium') => void;
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Homepage', icon: Home, gradient: 'from-purple-500 to-pink-500' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'company', label: 'Company', icon: Building2, gradient: 'from-green-500 to-emerald-500' },
    { id: 'community', label: 'Community', icon: Users, gradient: 'from-orange-500 to-red-500' },
    { id: 'career', label: 'Career Improve', icon: TrendingUp, gradient: 'from-violet-500 to-purple-500' },
    { id: 'premium', label: 'Premium', icon: Crown, gradient: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white shadow-2xl border-r border-gray-100 z-10">
      <div className="p-8">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              JobMatch
            </h1>
            <p className="text-xs text-gray-500">AI-Powered Careers</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as any)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? 'bg-gradient-to-r ' + item.gradient + ' text-white shadow-lg scale-105'
                    : 'text-gray-600 hover:bg-gray-50 hover:scale-102'
                } ${item.id === 'premium' ? 'hover:shadow-yellow-400/50 hover:shadow-lg' : ''}`}
              >
                <div className={`p-2 rounded-lg transition-all ${
                  isActive ? 'bg-white/20' : item.id === 'premium' 
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-400 group-hover:from-yellow-300 group-hover:to-orange-300 group-hover:shadow-yellow-400/50' 
                    : 'bg-gray-100 group-hover:bg-gradient-to-br group-hover:' + item.gradient + ' group-hover:text-white'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Decorative Element */}
        <div className="mt-12 p-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm mb-1">AI-Powered Matching</h3>
            <p className="text-xs text-gray-600">Find your perfect job</p>
          </div>
        </div>
      </div>
    </aside>
  );
}