import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';

// Mock data for search results
const mockSearchResults = {
  posts: [
    {
      id: 1,
      type: 'post',
      title: 'Managing Anxiety During Pregnancy',
      author: 'Sarah Johnson',
      date: '2 days ago',
      excerpt: 'Sharing my journey with anxiety during my second trimester...',
      likes: 45,
      comments: 12
    },
    {
      id: 2,
      type: 'post',
      title: 'Best Prenatal Vitamins',
      author: 'Emily Chen',
      date: '1 week ago',
      excerpt: 'After trying several brands, here are my top recommendations...',
      likes: 89,
      comments: 34
    }
  ],
  kins: [
    {
      id: 1,
      type: 'kin',
      name: 'Sarah Johnson',
      location: 'New York, NY',
      bio: 'First-time mom, 28 weeks pregnant',
      mutualKins: 5,
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20a%20smiling%20young%20woman%20with%20warm%20friendly%20expression%20soft%20natural%20lighting%20clean%20simple%20background%20modern%20casual%20style%20high%20quality%20photography&width=100&height=100&seq=kin1&orientation=squarish'
    },
    {
      id: 2,
      type: 'kin',
      name: 'Emily Chen',
      location: 'Los Angeles, CA',
      bio: 'Mom of two, pregnancy wellness advocate',
      mutualKins: 8,
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20a%20smiling%20asian%20woman%20with%20warm%20friendly%20expression%20soft%20natural%20lighting%20clean%20simple%20background%20modern%20casual%20style%20high%20quality%20photography&width=100&height=100&seq=kin2&orientation=squarish'
    }
  ],
  marketplace: [
    {
      id: 1,
      type: 'marketplace',
      name: 'Organic Prenatal Vitamins',
      seller: 'HealthyMom Store',
      price: 29.99,
      rating: 4.8,
      reviews: 234,
      image: 'https://readdy.ai/api/search-image?query=premium%20organic%20prenatal%20vitamin%20supplement%20bottle%20on%20clean%20white%20surface%20professional%20product%20photography%20soft%20natural%20lighting%20minimalist%20composition%20high%20quality%20detailed%20image&width=200&height=200&seq=product1&orientation=squarish'
    },
    {
      id: 2,
      type: 'marketplace',
      name: 'Maternity Yoga Mat',
      seller: 'FitPregnancy',
      price: 45.00,
      rating: 4.9,
      reviews: 156,
      image: 'https://readdy.ai/api/search-image?query=premium%20yoga%20mat%20rolled%20up%20on%20clean%20white%20surface%20soft%20pastel%20colors%20professional%20product%20photography%20minimalist%20composition%20natural%20lighting%20high%20quality%20detailed%20image&width=200&height=200&seq=product2&orientation=squarish'
    }
  ],
  events: [
    {
      id: 1,
      type: 'event',
      title: 'Prenatal Yoga Class',
      date: 'March 15, 2025',
      time: '10:00 AM',
      location: 'Community Center',
      attendees: 24,
      image: 'https://readdy.ai/api/search-image?query=peaceful%20yoga%20studio%20with%20soft%20natural%20lighting%20minimalist%20clean%20space%20wooden%20floors%20plants%20serene%20atmosphere%20professional%20interior%20photography%20warm%20tones%20high%20quality%20detailed%20image&width=200&height=150&seq=event1&orientation=landscape'
    },
    {
      id: 2,
      type: 'event',
      title: 'New Moms Support Group',
      date: 'March 20, 2025',
      time: '2:00 PM',
      location: 'Online',
      attendees: 45,
      image: 'https://readdy.ai/api/search-image?query=cozy%20support%20group%20meeting%20space%20with%20comfortable%20seating%20warm%20lighting%20welcoming%20atmosphere%20professional%20interior%20photography%20soft%20colors%20high%20quality%20detailed%20image&width=200&height=150&seq=event2&orientation=landscape'
    }
  ],
  groups: [
    {
      id: 1,
      type: 'group',
      name: 'First Time Moms',
      members: 1234,
      description: 'Support group for first-time mothers',
      activity: 'Very Active',
      image: 'https://readdy.ai/api/search-image?query=diverse%20group%20of%20happy%20mothers%20with%20babies%20warm%20friendly%20atmosphere%20soft%20natural%20lighting%20clean%20simple%20background%20professional%20photography%20joyful%20expressions%20high%20quality%20detailed%20image&width=200&height=150&seq=group1&orientation=landscape'
    },
    {
      id: 2,
      type: 'group',
      name: 'Pregnancy Wellness',
      members: 892,
      description: 'Tips and support for a healthy pregnancy',
      activity: 'Active',
      image: 'https://readdy.ai/api/search-image?query=peaceful%20wellness%20scene%20with%20natural%20elements%20soft%20pastel%20colors%20serene%20atmosphere%20professional%20photography%20minimalist%20composition%20high%20quality%20detailed%20image&width=200&height=150&seq=group2&orientation=landscape'
    }
  ],
  journals: [
    {
      id: 1,
      type: 'journal',
      title: 'My Pregnancy Journey',
      author: 'Sarah Johnson',
      date: 'March 10, 2025',
      excerpt: 'Week 28: Feeling the baby move more frequently now...',
      mood: 'Happy',
      image: 'https://readdy.ai/api/search-image?query=elegant%20journal%20notebook%20with%20pen%20on%20clean%20white%20surface%20soft%20natural%20lighting%20minimalist%20composition%20professional%20photography%20warm%20tones%20high%20quality%20detailed%20image&width=200&height=150&seq=journal1&orientation=landscape'
    }
  ]
};

const SearchResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [activeTab, setActiveTab] = useState<'all' | 'posts' | 'kins' | 'marketplace' | 'events' | 'groups' | 'journals'>('all');
  const [filteredResults, setFilteredResults] = useState<any>({});

  useEffect(() => {
    // Filter results based on search query (excluding HCP profiles)
    const filterResults = () => {
      if (!query) {
        setFilteredResults(mockSearchResults);
        return;
      }

      const lowerQuery = query.toLowerCase();
      
      const filtered = {
        posts: mockSearchResults.posts.filter(item => 
          item.title.toLowerCase().includes(lowerQuery) ||
          item.excerpt.toLowerCase().includes(lowerQuery) ||
          item.author.toLowerCase().includes(lowerQuery)
        ),
        // Filter out HCP profiles - only include regular kins
        kins: mockSearchResults.kins.filter(item => 
          (item.name.toLowerCase().includes(lowerQuery) ||
          item.bio.toLowerCase().includes(lowerQuery)) &&
          // Exclude HCP profiles (hospitals, specialists, doctors)
          !item.bio.toLowerCase().includes('hospital') &&
          !item.bio.toLowerCase().includes('specialist') &&
          !item.bio.toLowerCase().includes('doctor') &&
          !item.bio.toLowerCase().includes('physician') &&
          !item.bio.toLowerCase().includes('clinic') &&
          !item.bio.toLowerCase().includes('medical center')
        ),
        marketplace: mockSearchResults.marketplace.filter(item =>
          item.name.toLowerCase().includes(lowerQuery) ||
          item.seller.toLowerCase().includes(lowerQuery)
        ),
        events: mockSearchResults.events.filter(item =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.location.toLowerCase().includes(lowerQuery)
        ),
        groups: mockSearchResults.groups.filter(item =>
          item.name.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery)
        ),
        journals: mockSearchResults.journals.filter(item =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.excerpt.toLowerCase().includes(lowerQuery) ||
          item.author.toLowerCase().includes(lowerQuery)
        )
      };

      setFilteredResults(filtered);
    };

    filterResults();
  }, [query]);

  const getTotalResults = () => {
    return Object.values(filteredResults).reduce((acc: number, arr: any) => acc + (arr?.length || 0), 0);
  };

  const getTabResults = () => {
    if (activeTab === 'all') {
      return [
        ...(filteredResults.posts || []),
        ...(filteredResults.kins || []),
        ...(filteredResults.marketplace || []),
        ...(filteredResults.events || []),
        ...(filteredResults.groups || []),
        ...(filteredResults.journals || [])
      ];
    }
    return filteredResults[activeTab] || [];
  };

  const handleResultClick = (result: any) => {
    switch (result.type) {
      case 'post':
        // Navigate to post detail
        break;
      case 'kin':
        // Navigate to kin profile
        break;
      case 'marketplace':
        navigate(`/marketplace/product/${result.id}`);
        break;
      case 'event':
        // Navigate to event detail
        break;
      case 'group':
        // Navigate to group detail
        break;
      case 'journal':
        navigate(`/journal/entry/${result.id}`);
        break;
    }
  };

  const renderResultCard = (result: any) => {
    const cardStyles = {
      post: { icon: 'ri-article-line', color: '#003F7F', bg: '#E6F0FF' },
      kin: { icon: 'ri-user-line', color: '#FF1493', bg: '#FFE6F5' },
      marketplace: { icon: 'ri-shopping-bag-line', color: '#14B8A6', bg: '#E6F9F7' },
      event: { icon: 'ri-calendar-event-line', color: '#F59E0B', bg: '#FFF4E6' },
      group: { icon: 'ri-group-line', color: '#8B5CF6', bg: '#F3E6FF' },
      journal: { icon: 'ri-book-open-line', color: '#EC4899', bg: '#FFE6F2' }
    };

    const style = cardStyles[result.type as keyof typeof cardStyles];

    return (
      <div
        key={`${result.type}-${result.id}`}
        onClick={() => handleResultClick(result)}
        className="bg-white rounded-xl p-4 cursor-pointer active:scale-98 transition-transform"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
      >
        <div className="flex gap-3">
          {/* Icon */}
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: style.bg }}
          >
            <i className={`${style.icon} text-xl`} style={{ color: style.color }}></i>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[#003F7F] text-sm mb-1 truncate">
              {result.title || result.name}
            </h3>
            
            {result.type === 'post' && (
              <>
                <p className="text-xs text-[#666666] mb-2 line-clamp-2">{result.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                  <span>{result.author}</span>
                  <span>•</span>
                  <span>{result.date}</span>
                  <span>•</span>
                  <span>{result.likes} likes</span>
                </div>
              </>
            )}

            {result.type === 'kin' && (
              <>
                <p className="text-xs text-[#666666] mb-1">{result.bio}</p>
                <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <i className="ri-map-pin-line"></i>
                  <span>{result.location}</span>
                  <span>•</span>
                  <span>{result.mutualKins} mutual kins</span>
                </div>
              </>
            )}

            {result.type === 'marketplace' && (
              <>
                <p className="text-xs text-[#666666] mb-2">{result.seller}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm" style={{ color: '#14B8A6' }}>
                    ${result.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[#9CA3AF]">
                    <i className="ri-star-fill text-[#F59E0B]"></i>
                    <span>{result.rating}</span>
                    <span>({result.reviews})</span>
                  </div>
                </div>
              </>
            )}

            {result.type === 'event' && (
              <>
                <div className="flex items-center gap-2 text-xs text-[#666666] mb-1">
                  <i className="ri-calendar-line"></i>
                  <span>{result.date}</span>
                  <span>•</span>
                  <span>{result.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <i className="ri-map-pin-line"></i>
                  <span>{result.location}</span>
                  <span>•</span>
                  <span>{result.attendees} attending</span>
                </div>
              </>
            )}

            {result.type === 'group' && (
              <>
                <p className="text-xs text-[#666666] mb-2 line-clamp-2">{result.description}</p>
                <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                  <span>{result.members.toLocaleString()} members</span>
                  <span>•</span>
                  <span>{result.activity}</span>
                </div>
              </>
            )}

            {result.type === 'journal' && (
              <>
                <p className="text-xs text-[#666666] mb-2 line-clamp-2">{result.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                  <span>{result.author}</span>
                  <span>•</span>
                  <span>{result.date}</span>
                  <span>•</span>
                  <span className="px-2 py-0.5 rounded-full" style={{ backgroundColor: '#FFF4E6', color: '#F59E0B' }}>
                    {result.mood}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Thumbnail for certain types */}
          {(result.type === 'marketplace' || result.type === 'event' || result.type === 'group' || result.type === 'journal') && result.image && (
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <img 
                src={result.image} 
                alt={result.title || result.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20">
      {/* Header */}
      <TopHeader 
        title="Search Results"
        showBackButton={true}
        onBackClick={() => navigate(-1)}
      />

      {/* Search Query & Results Count */}
      <div className="bg-white px-4 py-3 border-b border-[#E5E7EB]">
        <p className="text-sm text-[#666666]">
          Results for <span className="font-semibold text-[#003F7F]">"{query}"</span>
        </p>
        <p className="text-xs text-[#9CA3AF] mt-1">
          {getTotalResults()} results found
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white px-4 py-3 border-b border-[#E5E7EB] overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {[
            { key: 'all', label: 'All', count: getTotalResults() },
            { key: 'posts', label: 'Posts', count: filteredResults.posts?.length || 0 },
            { key: 'kins', label: 'Kins', count: filteredResults.kins?.length || 0 },
            { key: 'marketplace', label: 'Marketplace', count: filteredResults.marketplace?.length || 0 },
            { key: 'events', label: 'Events', count: filteredResults.events?.length || 0 },
            { key: 'groups', label: 'Groups', count: filteredResults.groups?.length || 0 },
            { key: 'journals', label: 'Journals', count: filteredResults.journals?.length || 0 }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all active:scale-95 ${
                activeTab === tab.key
                  ? 'text-white'
                  : 'bg-[#F3F4F6] text-[#666666]'
              }`}
              style={activeTab === tab.key ? { backgroundColor: '#14B8A6' } : {}}
            >
              {tab.label} {tab.count > 0 && `(${tab.count})`}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="p-4 space-y-3">
        {getTabResults().length > 0 ? (
          getTabResults().map(result => renderResultCard(result))
        ) : (
          <div className="text-center py-12">
            <i className="ri-search-line text-5xl text-[#E5E7EB] mb-4"></i>
            <p className="text-[#666666] font-medium mb-1">No results found</p>
            <p className="text-sm text-[#9CA3AF]">Try adjusting your search terms</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default SearchResultsPage;
