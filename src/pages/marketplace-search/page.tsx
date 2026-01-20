
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MarketplaceSearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches] = useState(['Beanie', 'Vitamin D', 'Compression socks', 'Headscarf']);

  const popularSearches = ['Medical supplies', 'Wellness products', 'Handmade items', 'Edible goods'];

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Search */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform flex-shrink-0"
          >
            <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
          <div className="flex-1 relative">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              autoFocus
              className="w-full pl-10 pr-10 py-2 rounded-full text-sm border"
              style={{ borderColor: '#E0E0E0', backgroundColor: '#F5F5F5' }}
            />
            <i 
              className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-base"
              style={{ color: '#9CA3AF' }}
            ></i>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line text-base" style={{ color: '#9CA3AF' }}></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 px-4">
        {/* Recent Searches */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold" style={{ color: '#003F7F' }}>Recent Searches</h2>
            <button className="text-xs cursor-pointer" style={{ color: '#FF1493' }}>Clear All</button>
          </div>
          <div className="space-y-2">
            {recentSearches.map((search, index) => (
              <button 
                key={index}
                onClick={() => setSearchQuery(search)}
                className="w-full flex items-center gap-3 py-2 cursor-pointer active:scale-95 transition-transform"
              >
                <i className="ri-time-line text-base" style={{ color: '#9CA3AF' }}></i>
                <span className="flex-1 text-left text-sm" style={{ color: '#1F2937' }}>{search}</span>
                <i className="ri-arrow-right-up-line text-sm" style={{ color: '#9CA3AF' }}></i>
              </button>
            ))}
          </div>
        </div>

        {/* Popular Searches */}
        <div>
          <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((search, index) => (
              <button 
                key={index}
                onClick={() => setSearchQuery(search)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#F5F5F5', color: '#666666' }}
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceSearchPage;
