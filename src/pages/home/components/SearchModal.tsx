import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchModalProps {
  onClose: () => void;
}

const SearchModal = ({ onClose }: SearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const recentSearches = ['Diabetes support', 'Wellness products', 'Mental health'];
  const popularSearches = ['Mental health', 'Nutrition tips', 'Exercise routines', 'Sleep hygiene'];

  // Mock search results based on query
  const getSearchResults = () => {
    if (!searchQuery.trim()) return null;

    return {
      posts: [
        { id: 1, title: 'Managing diabetes with diet', author: 'Dr. Sarah Johnson', type: 'Post' },
        { id: 2, title: 'Mental health awareness week', author: 'CareKin Community', type: 'Post' },
      ],
      kins: [
        { id: 1, name: 'Sarah Johnson', role: 'Endocrinologist', type: 'Kin' },
        { id: 2, name: 'Michael Chen', role: 'Nutritionist', type: 'Kin' },
      ],
      marketplace: [
        { id: 1, name: 'Blood Pressure Monitor', price: 'KES 3,500', type: 'Marketplace' },
        { id: 2, name: 'Yoga Mat', price: 'KES 1,200', type: 'Marketplace' },
      ],
      events: [
        { id: 1, name: 'Mental Health Workshop', date: 'March 15, 2024', type: 'Event' },
      ],
    };
  };

  const searchResults = getSearchResults();

  const categoryColors = {
    Post: '#003F7F',
    Kin: '#FF1493',
    Marketplace: '#F97316',
    Event: '#16A34A',
  };

  const handleViewAllResults = () => {
    if (searchQuery.trim()) {
      onClose();
      navigate(`/search-results?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onClose();
      navigate(`/search-results?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[60] flex flex-col">
      {/* Search Header */}
      <div 
        className="px-4 py-2 bg-white"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search everything..."
              className="w-full px-4 py-2 pr-10 rounded-full text-sm focus:outline-none"
              style={{ border: '1px solid #E0E0E0' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <i className="ri-close-line text-lg" style={{ color: '#9CA3AF' }}></i>
              </button>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-sm font-medium cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ color: '#003F7F' }}
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Search Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {!searchQuery ? (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>Recent</h3>
                  <button 
                    className="text-xs cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                    style={{ color: '#003F7F' }}
                  >
                    Clear all
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((search, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickSearch(search)}
                      className="w-full flex items-center gap-3 p-2 rounded-xl cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F9F9F9' }}
                    >
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-time-line text-lg" style={{ color: '#9CA3AF' }}></i>
                      </div>
                      <span className="flex-1 text-left text-sm" style={{ color: '#1F2937' }}>{search}</span>
                      <i className="ri-arrow-right-up-line text-base" style={{ color: '#9CA3AF' }}></i>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Searches */}
            <div>
              <h3 className="text-sm font-semibold mb-3" style={{ color: '#1F2937' }}>Popular</h3>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((search, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickSearch(search)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                    style={{ 
                      backgroundColor: '#F3F4F6',
                      color: '#6B7280'
                    }}
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : searchResults ? (
          <>
            {/* Posts Results */}
            {searchResults.posts.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-semibold mb-2 flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                  <div 
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: categoryColors.Post }}
                  ></div>
                  POSTS
                </h3>
                <div className="space-y-2">
                  {searchResults.posts.slice(0, 3).map((post) => (
                    <button
                      key={post.id}
                      className="w-full flex items-start gap-3 p-2 rounded-xl cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F9F9F9' }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#E0F2FE' }}
                      >
                        <i className="ri-file-text-line text-base" style={{ color: categoryColors.Post }}></i>
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{post.title}</p>
                        <p className="text-xs" style={{ color: '#9CA3AF' }}>{post.author}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Kins Results */}
            {searchResults.kins.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-semibold mb-2 flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                  <div 
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: categoryColors.Kin }}
                  ></div>
                  KINS
                </h3>
                <div className="space-y-2">
                  {searchResults.kins.slice(0, 3).map((kin) => (
                    <button
                      key={kin.id}
                      className="w-full flex items-center gap-3 p-2 rounded-xl cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F9F9F9' }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#FFF0F8' }}
                      >
                        <i className="ri-user-line text-base" style={{ color: categoryColors.Kin }}></i>
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{kin.name}</p>
                        <p className="text-xs" style={{ color: '#9CA3AF' }}>{kin.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Marketplace Results */}
            {searchResults.marketplace.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-semibold mb-2 flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                  <div 
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: categoryColors.Marketplace }}
                  ></div>
                  MARKETPLACE
                </h3>
                <div className="space-y-2">
                  {searchResults.marketplace.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      className="w-full flex items-center gap-3 p-2 rounded-xl cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F9F9F9' }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#FFF7ED' }}
                      >
                        <i className="ri-shopping-bag-line text-base" style={{ color: categoryColors.Marketplace }}></i>
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{item.name}</p>
                        <p className="text-xs font-semibold" style={{ color: '#FF1493' }}>{item.price}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Events Results */}
            {searchResults.events.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xs font-semibold mb-2 flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                  <div 
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: categoryColors.Event }}
                  ></div>
                  EVENTS
                </h3>
                <div className="space-y-2">
                  {searchResults.events.slice(0, 3).map((event) => (
                    <button
                      key={event.id}
                      className="w-full flex items-center gap-3 p-2 rounded-xl cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F9F9F9' }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#DCFCE7' }}
                      >
                        <i className="ri-calendar-event-line text-base" style={{ color: categoryColors.Event }}></i>
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{event.name}</p>
                        <p className="text-xs" style={{ color: '#9CA3AF' }}>{event.date}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* View All Results Button */}
            <button
              onClick={handleViewAllResults}
              className="w-full text-center py-3 text-teal-600 font-medium hover:bg-gray-50 rounded-lg transition-colors cursor-pointer active:scale-95 whitespace-nowrap"
            >
              View All Results
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default SearchModal;
