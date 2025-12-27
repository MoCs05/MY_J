import { useState } from 'react';
import { Home, Briefcase, Building2, Users, TrendingUp, Crown, Bell, MessageSquare, Bookmark, User } from 'lucide-react';

interface TopBarProps {
  currentPage: string;
  onPageChange: (page: 'home' | 'jobs' | 'company' | 'community' | 'career' | 'account' | 'premium') => void;
  onAccountClick: () => void;
}

export function TopBar({ currentPage, onPageChange, onAccountClick }: TopBarProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const navigationItems = [
    { 
      id: 'home', 
      label: 'Homepage', 
      icon: Home, 
      activePillClass: 'bg-gradient-to-r from-purple-500 to-pink-500',
      iconBgClass: 'bg-gradient-to-br from-purple-500 to-pink-500'
    },
    { 
      id: 'jobs', 
      label: 'Jobs', 
      icon: Briefcase, 
      activePillClass: 'bg-gradient-to-r from-blue-500 to-cyan-500',
      iconBgClass: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    { 
      id: 'company', 
      label: 'Company', 
      icon: Building2, 
      activePillClass: 'bg-gradient-to-r from-green-500 to-emerald-500',
      iconBgClass: 'bg-gradient-to-br from-green-500 to-emerald-500'
    },
    { 
      id: 'community', 
      label: 'Community', 
      icon: Users, 
      activePillClass: 'bg-gradient-to-r from-orange-500 to-red-500',
      iconBgClass: 'bg-gradient-to-br from-orange-500 to-red-500'
    },
    { 
      id: 'career', 
      label: 'Career Improve', 
      icon: TrendingUp, 
      activePillClass: 'bg-gradient-to-r from-violet-500 to-purple-500',
      iconBgClass: 'bg-gradient-to-br from-violet-500 to-purple-500'
    },
    { 
      id: 'premium', 
      label: 'Premium', 
      icon: Crown, 
      activePillClass: '',
      iconBgClass: ''
    },
  ];

  const topBarItems = [
    { icon: Bell, label: 'Notifications', badge: 3, gradient: 'from-blue-500 to-cyan-500', onClick: undefined },
    { icon: MessageSquare, label: 'Messages', badge: 5, gradient: 'from-green-500 to-emerald-500', onClick: undefined },
    { icon: Bookmark, label: 'Saved', badge: 12, gradient: 'from-orange-500 to-red-500', onClick: undefined },
    { icon: User, label: 'Account', badge: null, gradient: 'from-purple-500 to-pink-500', onClick: onAccountClick },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="px-8 py-4">
        <div className="flex items-center">
          {/* Navigation items spread across left */}
          <div className="flex items-center gap-4 flex-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              const isHighlighted = isActive || hovered === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id as any)}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ease-in-out group ${
                    isHighlighted ? (item.id === 'premium' ? '' : item.activePillClass) + ' text-white shadow-lg scale-105' : 'text-gray-600'
                  }`}
                  style={item.id === 'premium' && isHighlighted ? { backgroundImage: 'linear-gradient(90deg, #F59E0B 0%, #F97316 100%)' } : {}}
                >
                  <div className={`p-1.5 rounded-lg transition-colors transition-shadow transition-transform duration-200 ease-in-out ring-2 ${
                    isHighlighted ? (item.id === 'premium' ? '' : item.iconBgClass) + ' ring-white/50' : 'ring-gray-200'
                  }`}
                  style={item.id === 'premium' && isHighlighted ? { backgroundColor: '#F59E0B' } : {}}
                  >
                    <Icon className="w-4 h-4 text-current transition-colors duration-200 ease-in-out" />
                  </div>
                  <span className="font-medium text-sm transition-colors duration-200 ease-in-out">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Top bar items on the right */}
          <div className="flex items-center gap-3">
            {topBarItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  onClick={item.onClick}
                  className={`relative group flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 ${
                    item.icon === User ? 'rounded-full' : ''
                  }`}
                >
                  {item.icon === User ? (
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  ) : (
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${item.gradient} shadow-md group-hover:shadow-lg transition-shadow`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <span className="text-sm text-gray-700 hidden xl:block">{item.label}</span>
                  {item.badge && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xs text-white shadow-lg">
                      {item.badge}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}