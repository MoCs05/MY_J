import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { SearchSection } from './components/SearchSection';
import { AIAssistant } from './components/AIAssistant';
import { JobOpportunities } from './components/JobOpportunities';
import { ContactUs } from './components/ContactUs';
import { JobsPage } from './components/JobsPage';
import { CompanyPage } from './components/CompanyPage';
import { CommunityPage } from './components/CommunityPage';
import { CareerImprovePage } from './components/CareerImprovePage';
import { AccountPage } from './components/AccountPage';
import { mockJobs } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'jobs' | 'company' | 'community' | 'career' | 'account' | 'premium'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [uploadedCV, setUploadedCV] = useState<File | null>(null);

  const handleSearch = () => {
    console.log('Searching for:', searchQuery, 'in', selectedCountry);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'jobs':
        return <JobsPage />;
      case 'company':
        return <CompanyPage />;
      case 'community':
        return <CommunityPage />;
      case 'career':
        return <CareerImprovePage />;
      case 'account':
        return <AccountPage />;
      case 'premium':
        return (
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl mb-4">Premium Features</h2>
            <p>Unlock advanced AI insights and premium job matching.</p>
          </div>
        );
      default:
        return (
          <>
            <SearchSection
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
              onSearch={handleSearch}
            />
            <AIAssistant uploadedCV={uploadedCV} setUploadedCV={setUploadedCV} />
            <JobOpportunities jobs={mockJobs} />
            <ContactUs />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <TopBar currentPage={currentPage} onPageChange={setCurrentPage} onAccountClick={() => setCurrentPage('account')} />
      
      <main className="p-8">
        {renderContent()}
      </main>
    </div>
  );
}