import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchModalProps {
  onClose: () => void;
  activeTab: 'community' | 'vendor';
}

const SearchModal = ({ onClose, activeTab }: SearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const [recentSearches] = useState([
    'Wheelchair',
    'Blood pressure monitor',
    'Herbal tea',
    'Walking cane'
  ]);

  // Mock search results
  const getSearchResults = () => {
    if (!searchQuery.trim()) return null;

    return [
      { id: 1, name: 'Blood Pressure Monitor', price: 'KES 3,500', category: 'Medical Devices' },
      { id: 2, name: 'Wheelchair - Foldable', price: 'KES 15,000', category: 'Mobility Aids' },
      { id: 3, name: 'Yoga Mat Premium', price: 'KES 1,200', category: 'Fitness' },
      { id: 4, name: 'Herbal Tea Set', price: 'KES 800', category: 'Wellness' },
    ];
  };

  const searchResults = getSearchResults();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      onClose();
      navigate(`/search-results?q=${encodeURIComponent(query)}&filter=marketplace`);
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="fixed inset-0 bg-white z-50">
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-3" style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <button
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
        </button>
        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
            placeholder={`Search ${activeTab === 'community' ? 'community listings' : 'vendor products'}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border"
            style={{ borderColor: '#E0E0E0' }}
            autoFocus
          />
          <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-base" style={{ color: '#9CA3AF' }}></i>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-close-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4">
        {searchQuery && searchResults ? (
          <div>
            <p className="text-sm mb-3 font-medium" style={{ color: '#1F2937' }}>
              Search results for "{searchQuery}"
            </p>
            <div className="space-y-2 mb-4">
              {searchResults.slice(0, 5).map((result) => (
                <button
                  key={result.id}
                  onClick={() => handleSearch(result.name)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-95 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: '#FFF7ED' }}
                  >
                    <i className="ri-shopping-bag-line text-lg" style={{ color: '#F97316' }}></i>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{result.name}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{result.category}</p>
                  </div>
                  <span className="text-sm font-bold" style={{ color: '#FF1493' }}>{result.price}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => handleSearch(searchQuery)}
              className="w-full text-center py-3 text-teal-600 font-medium hover:bg-gray-50 rounded-lg transition-colors cursor-pointer active:scale-95 whitespace-nowrap"
            >
              View All Results
            </button>
          </div>
        ) : (
          <div>
            <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Recent Searches</h3>
            <div className="space-y-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickSearch(search)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-95 transition-transform"
                  style={{ backgroundColor: '#F9FAFB' }}
                >
                  <i className="ri-time-line text-base" style={{ color: '#9CA3AF' }}></i>
                  <span className="flex-1 text-left text-sm" style={{ color: '#1F2937' }}>{search}</span>
                  <i className="ri-arrow-right-up-line text-base" style={{ color: '#9CA3AF' }}></i>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
