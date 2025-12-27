import { Building2, Users, MapPin, Star, TrendingUp } from 'lucide-react';

export function CompanyPage() {
  const companies = [
    { name: 'TechCorp', employees: '1000+', location: 'San Francisco, CA', rating: 4.8, openings: 15 },
    { name: 'DesignHub', employees: '500+', location: 'New York, NY', rating: 4.6, openings: 8 },
    { name: 'StartupXYZ', employees: '100+', location: 'Remote', rating: 4.9, openings: 12 },
    { name: 'CloudScale', employees: '2000+', location: 'Seattle, WA', rating: 4.7, openings: 20 },
  ];

  const gradients = [
    'from-purple-500 to-pink-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
  ];

  return (
    <div>
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl shadow-lg">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Top Companies
            </h1>
            <p className="text-gray-600">Discover great places to work</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-[1.02] border border-gray-100"
          >
            <div className={`h-2 bg-gradient-to-r ${gradients[index]}`}></div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradients[index]} flex items-center justify-center shadow-lg`}>
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm">{company.rating}</span>
                </div>
              </div>
              
              <h3 className="text-xl mb-4">{company.name}</h3>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>{company.employees} employees</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{company.openings} open positions</span>
                </div>
              </div>

              <button className={`w-full py-3 rounded-xl text-white bg-gradient-to-r ${gradients[index]} shadow-md hover:shadow-xl transition-all hover:scale-[1.02]`}>
                View Company
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
