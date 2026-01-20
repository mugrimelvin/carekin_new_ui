import { useState } from 'react';
import { providersData } from '../../../mocks/appointments';

interface SelectProviderStepProps {
  onSelect: (provider: any) => void;
  onBack: () => void;
}

const SelectProviderStep = ({ onSelect, onBack }: SelectProviderStepProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProviders = providersData.filter(provider =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    provider.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4" style={{ paddingTop: '8px', paddingBottom: '8px' }}>
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-arrow-left-line text-2xl" style={{ color: '#003F7F' }}></i>
          </button>
          <h1 className="text-xl font-semibold" style={{ color: '#003F7F' }}>Select Provider</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4">
        <div className="relative">
          <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search providers..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-pink-500"
          />
        </div>
      </div>

      {/* Featured Providers */}
      <div className="px-4">
        <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Featured Providers</h2>
        <div className="space-y-3">
          {filteredProviders.map(provider => (
            <div
              key={provider.id}
              className="bg-white border rounded-xl p-4"
              style={{ borderColor: '#E0E0E0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-start gap-3 mb-3">
                <img
                  alt={provider.name}
                  className="w-16 h-16 rounded-full object-cover object-top"
                  src={provider.avatar}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold mb-1" style={{ color: '#003F7F' }}>
                    {provider.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">{provider.specialty}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <i className="ri-star-fill text-sm" style={{ color: '#FFA726' }}></i>
                      <span className="text-sm font-semibold" style={{ color: '#333333' }}>
                        {provider.rating}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">({provider.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2 mb-3 text-sm text-gray-600">
                <i className="ri-map-pin-line text-base text-gray-400 mt-0.5"></i>
                <p className="flex-1">{provider.location}</p>
              </div>
              <button
                onClick={() => onSelect(provider)}
                className="w-full py-2.5 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ backgroundColor: '#FF1493' }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectProviderStep;
