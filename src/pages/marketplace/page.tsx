import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../../components/feature/BottomNavigation';
import CommunityProductCard from './components/CommunityProductCard';
import VendorProductCard from './components/VendorProductCard';
import CommunityProductDetailModal from './components/CommunityProductDetailModal';
import CreateListingModal from './components/CreateListingModal';
import SearchModal from './components/SearchModal';
import FilterModal from './components/FilterModal';

const MarketplacePage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [showBars, setShowBars] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showWarning, setShowWarning] = useState(false);

  const categories = ['All', 'Medical', 'Wellness', 'Essentials', 'Handmade', 'Edible'];

  // Show warning on first visit
  useEffect(() => {
    const hasSeenWarning = localStorage.getItem('marketplaceWarningShown');
    if (!hasSeenWarning) {
      setShowWarning(true);
      localStorage.setItem('marketplaceWarningShown', 'true');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show bars when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        setShowBars(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowBars(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const communityProducts = [
    {
      id: 1,
      name: 'Wheelchair - Barely Used',
      price: 8500,
      isDonating: false,
      condition: 'Like New',
      location: 'Nairobi, Westlands',
      description: 'Lightweight wheelchair in excellent condition. Used for only 2 months during recovery. Foldable for easy storage and transport.',
      image: 'https://readdy.ai/api/search-image?query=modern%20lightweight%20wheelchair%20on%20clean%20white%20background%2C%20medical%20equipment%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=wchair1&orientation=squarish',
      category: 'Medical',
      seller: {
        id: 1,
        name: 'Sarah Mwangi',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller1&orientation=squarish',
        memberSince: 'Jan 2024'
      }
    },
    {
      id: 2,
      name: 'Blood Pressure Monitor',
      isDonating: true,
      condition: 'Good',
      location: 'Mombasa, Nyali',
      description: 'Digital blood pressure monitor. Works perfectly. Donating to someone who needs it.',
      image: 'https://readdy.ai/api/search-image?query=digital%20blood%20pressure%20monitor%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=bpmon1&orientation=squarish',
      category: 'Medical',
      seller: {
        id: 2,
        name: 'John Kamau',
        avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller2&orientation=squarish',
        memberSince: 'Mar 2024'
      }
    },
    {
      id: 3,
      name: 'Herbal Tea Collection',
      price: 1200,
      isDonating: false,
      condition: 'New',
      location: 'Kisumu, Milimani',
      description: 'Organic herbal tea collection. Includes chamomile, peppermint, and ginger tea. Perfect for relaxation and wellness.',
      image: 'https://readdy.ai/api/search-image?query=herbal%20tea%20collection%20boxes%20on%20clean%20white%20background%2C%20wellness%20products%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=tea1&orientation=squarish',
      category: 'Wellness',
      seller: {
        id: 3,
        name: 'Grace Achieng',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller3&orientation=squarish',
        memberSince: 'Feb 2024'
      }
    },
    {
      id: 4,
      name: 'Handmade Comfort Blanket',
      price: 2500,
      isDonating: false,
      condition: 'New',
      location: 'Nakuru, Milimani',
      description: 'Soft, handmade blanket perfect for patients. Made with love and care.',
      image: 'https://readdy.ai/api/search-image?query=soft%20comfort%20blanket%20folded%20on%20clean%20white%20background%2C%20cozy%20textile%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=blanket1&orientation=squarish',
      category: 'Handmade',
      seller: {
        id: 4,
        name: 'Mary Wanjiru',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller4&orientation=squarish',
        memberSince: 'Dec 2023'
      }
    },
    {
      id: 5,
      name: 'Organic Honey - 500ml',
      price: 1800,
      isDonating: false,
      condition: 'Fresh',
      location: 'Eldoret, Pioneer',
      description: 'Pure organic honey from local beekeepers. Rich in antioxidants and natural enzymes. Perfect for health and wellness.',
      image: 'https://readdy.ai/api/search-image?query=organic%20honey%20jar%20on%20clean%20white%20background%2C%20natural%20product%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=honey1&orientation=squarish',
      category: 'Edible',
      seller: {
        id: 5,
        name: 'Peter Omondi',
        avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller5&orientation=squarish',
        memberSince: 'Nov 2023'
      }
    },
    {
      id: 6,
      name: 'Walking Cane - Adjustable',
      isDonating: true,
      condition: 'Like New',
      location: 'Nairobi, Karen',
      description: 'Adjustable walking cane with ergonomic handle. No longer needed. Free to anyone who needs it.',
      image: 'https://readdy.ai/api/search-image?query=adjustable%20walking%20cane%20on%20clean%20white%20background%2C%20medical%20aid%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=cane1&orientation=squarish',
      category: 'Medical',
      seller: {
        id: 6,
        name: 'David Njoroge',
        avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller6&orientation=squarish',
        memberSince: 'Jan 2024'
      }
    },
    {
      id: 7,
      name: 'Cashew Nuts - 250g',
      price: 650,
      isDonating: false,
      condition: 'Fresh',
      location: 'Mombasa, Bamburi',
      description: 'Fresh roasted cashew nuts. Rich in healthy fats and protein. Perfect snack for recovery.',
      image: 'https://readdy.ai/api/search-image?query=roasted%20cashew%20nuts%20in%20bowl%20on%20clean%20white%20background%2C%20healthy%20snack%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=cashew1&orientation=squarish',
      category: 'Edible',
      seller: {
        id: 7,
        name: 'Lucy Wambui',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller7&orientation=squarish',
        memberSince: 'Oct 2023'
      }
    },
    {
      id: 8,
      name: 'Essential Oil Set',
      price: 3200,
      isDonating: false,
      condition: 'New',
      location: 'Nairobi, Westlands',
      description: 'Set of 6 essential oils: lavender, eucalyptus, peppermint, tea tree, lemon, and rosemary. Perfect for aromatherapy.',
      image: 'https://readdy.ai/api/search-image?query=essential%20oil%20bottles%20set%20on%20clean%20white%20background%2C%20wellness%20products%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=oils1&orientation=squarish',
      category: 'Wellness',
      seller: {
        id: 8,
        name: 'Anne Muthoni',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller8&orientation=squarish',
        memberSince: 'Sep 2023'
      }
    },
    {
      id: 9,
      name: 'Bed Rest Pillow',
      price: 4500,
      isDonating: false,
      condition: 'Like New',
      location: 'Kisumu, Milimani',
      description: 'Comfortable bed rest pillow with arms. Perfect for reading or watching TV in bed. Barely used.',
      image: 'https://readdy.ai/api/search-image?query=bed%20rest%20pillow%20with%20arms%20on%20clean%20white%20background%2C%20comfort%20product%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=pillow1&orientation=squarish',
      category: 'Essentials',
      seller: {
        id: 9,
        name: 'James Otieno',
        avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller9&orientation=squarish',
        memberSince: 'Aug 2023'
      }
    },
    {
      id: 10,
      name: 'Handmade Prayer Beads',
      price: 800,
      isDonating: false,
      condition: 'New',
      location: 'Nakuru, Milimani',
      description: 'Beautiful handmade prayer beads. Made with natural wood. Perfect for meditation and prayer.',
      image: 'https://readdy.ai/api/search-image?query=wooden%20prayer%20beads%20on%20clean%20white%20background%2C%20handmade%20craft%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=beads1&orientation=squarish',
      category: 'Handmade',
      seller: {
        id: 10,
        name: 'Ruth Njeri',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller10&orientation=squarish',
        memberSince: 'Jul 2023'
      }
    },
    {
      id: 11,
      name: 'Almond Butter - 300g',
      price: 1500,
      isDonating: false,
      condition: 'Fresh',
      location: 'Nairobi, Karen',
      description: 'Homemade almond butter. No added sugar or preservatives. Rich in protein and healthy fats.',
      image: 'https://readdy.ai/api/search-image?query=almond%20butter%20jar%20on%20clean%20white%20background%2C%20healthy%20food%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=almond1&orientation=squarish',
      category: 'Edible',
      seller: {
        id: 11,
        name: 'Michael Kariuki',
        avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller11&orientation=squarish',
        memberSince: 'Jun 2023'
      }
    },
    {
      id: 12,
      name: 'Heating Pad',
      isDonating: true,
      condition: 'Good',
      location: 'Mombasa, Nyali',
      description: 'Electric heating pad for pain relief. Works perfectly. Donating to someone who needs it.',
      image: 'https://readdy.ai/api/search-image?query=electric%20heating%20pad%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=heat1&orientation=squarish',
      category: 'Medical',
      seller: {
        id: 12,
        name: 'Susan Akinyi',
        avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=seller12&orientation=squarish',
        memberSince: 'May 2023'
      }
    }
  ];

  const vendorProducts = [
    {
      id: 101,
      name: 'Vitamin D3 Supplements',
      price: 1500,
      originalPrice: 2000,
      discount: 25,
      stock: 45,
      image: 'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20supplement%2C%20centered%20composition&width=400&height=400&seq=vitd1&orientation=squarish',
      vendor: {
        name: 'HealthPlus Pharmacy',
        verified: true
      },
      rating: 4.8,
      reviews: 234,
      category: 'Medical'
    },
    {
      id: 102,
      name: 'Compression Socks',
      price: 900,
      originalPrice: 1200,
      discount: 25,
      stock: 120,
      image: 'https://readdy.ai/api/search-image?query=medical%20compression%20socks%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20garment%2C%20centered%20composition&width=400&height=400&seq=socks1&orientation=squarish',
      vendor: {
        name: 'MediCare Supplies',
        verified: true
      },
      rating: 4.6,
      reviews: 156,
      category: 'Medical'
    },
    {
      id: 103,
      name: 'Digital Thermometer',
      price: 650,
      originalPrice: 850,
      discount: 24,
      stock: 89,
      image: 'https://readdy.ai/api/search-image?query=digital%20thermometer%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=therm1&orientation=squarish',
      vendor: {
        name: 'HealthPlus Pharmacy',
        verified: true
      },
      rating: 4.9,
      reviews: 312,
      category: 'Medical'
    },
    {
      id: 104,
      name: 'Omega-3 Fish Oil',
      price: 2200,
      originalPrice: 2800,
      discount: 21,
      stock: 67,
      image: 'https://readdy.ai/api/search-image?query=omega%203%20fish%20oil%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20health%20supplement%2C%20centered%20composition&width=400&height=400&seq=omega1&orientation=squarish',
      vendor: {
        name: 'Wellness Hub',
        verified: true
      },
      rating: 4.7,
      reviews: 189,
      category: 'Wellness'
    },
    {
      id: 105,
      name: 'Pulse Oximeter',
      price: 2500,
      originalPrice: 3200,
      discount: 22,
      stock: 34,
      image: 'https://readdy.ai/api/search-image?query=pulse%20oximeter%20device%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=pulse1&orientation=squarish',
      vendor: {
        name: 'MediCare Supplies',
        verified: true
      },
      rating: 4.8,
      reviews: 278,
      category: 'Medical'
    },
    {
      id: 106,
      name: 'Yoga Mat Premium',
      price: 3500,
      originalPrice: 4500,
      discount: 22,
      stock: 56,
      image: 'https://readdy.ai/api/search-image?query=premium%20yoga%20mat%20rolled%20on%20clean%20white%20background%2C%20wellness%20product%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=yoga1&orientation=squarish',
      vendor: {
        name: 'Wellness Hub',
        verified: true
      },
      rating: 4.7,
      reviews: 145,
      category: 'Wellness'
    },
    {
      id: 107,
      name: 'First Aid Kit Complete',
      price: 4200,
      originalPrice: 5500,
      discount: 24,
      stock: 23,
      image: 'https://readdy.ai/api/search-image?query=complete%20first%20aid%20kit%20box%20on%20clean%20white%20background%2C%20medical%20supplies%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=firstaid1&orientation=squarish',
      vendor: {
        name: 'HealthPlus Pharmacy',
        verified: true
      },
      rating: 4.9,
      reviews: 412,
      category: 'Essentials'
    },
    {
      id: 108,
      name: 'Multivitamin Complex',
      price: 1800,
      originalPrice: 2400,
      discount: 25,
      stock: 78,
      image: 'https://readdy.ai/api/search-image?query=multivitamin%20supplement%20bottle%20on%20clean%20white%20background%2C%20health%20supplement%2C%20product%20photography%2C%20centered%20composition&width=400&height=400&seq=multi1&orientation=squarish',
      vendor: {
        name: 'Wellness Hub',
        verified: true
      },
      rating: 4.6,
      reviews: 198,
      category: 'Wellness'
    }
  ];

  const filteredCommunityProducts = communityProducts.filter(product => {
    if (activeCategory !== 'All' && product.category !== activeCategory) return false;
    return true;
  });

  const handleProductClick = (id: number) => {
    const product = communityProducts.find(p => p.id === id);
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 flex items-center justify-between"
        style={{ 
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          height: '44px'
        }}
      >
        <h1 className="text-xl font-bold" style={{ fontFamily: 'Pacifico, cursive' }}>
          <span style={{ color: '#003F7F' }}>Care</span>
          <span style={{ color: '#FF1493' }}>Kin</span>
        </h1>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowSearch(true)}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-search-line text-xl" style={{ color: '#003F7F' }}></i>
          </button>
          <button 
            onClick={() => navigate('/marketplace/notifications')}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform relative"
          >
            <i className="ri-notification-3-line text-xl" style={{ color: '#003F7F' }}></i>
            <div 
              className="absolute top-0 right-0 w-2 h-2 rounded-full animate-badge-pulse"
              style={{ backgroundColor: '#FF1493' }}
            ></div>
          </button>
          <button 
            onClick={() => navigate('/cart')}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform relative"
          >
            <i className="ri-shopping-cart-line text-xl" style={{ color: '#003F7F' }}></i>
            <div 
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-badge-pulse"
              style={{ backgroundColor: '#FF1493' }}
            >
              3
            </div>
          </button>
        </div>
      </div>

      {/* Community Store Title */}
      <div 
        className={`fixed left-0 right-0 bg-white z-30 px-4 py-3 transition-transform duration-300`}
        style={{ 
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          top: '44px',
          transform: showBars ? 'translateY(0)' : 'translateY(-100%)'
        }}
      >
        <h2 className="text-base font-bold text-center" style={{ color: '#003F7F' }}>
          Community Store
        </h2>
        <p className="text-xs text-center mt-0.5" style={{ color: '#FF1493' }}>
          Patients Supporting Patients
        </p>
      </div>

      {/* Category Chips */}
      <div 
        className={`fixed left-0 right-0 bg-white z-20 px-4 py-2 flex items-center gap-2 overflow-x-auto transition-transform duration-300`}
        style={{ 
          top: '88px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          transform: showBars ? 'translateY(0)' : 'translateY(-100%)'
        }}
      >
        <div className="flex gap-2 flex-nowrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{
                backgroundColor: activeCategory === cat ? '#FF1493' : '#F5F5F5',
                color: activeCategory === cat ? '#FFFFFF' : '#666666'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filter Icon */}
        <button 
          onClick={() => setShowFilter(true)}
          className="ml-auto flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          style={{ backgroundColor: '#F5F5F5' }}
        >
          <i 
            className="ri-filter-3-line text-base"
            style={{ color: '#666666' }}
          ></i>
        </button>
      </div>

      {/* Products Grid */}
      <div 
        ref={scrollContainerRef}
        className="px-2 pt-2 grid grid-cols-2 gap-2"
        style={{ 
          marginTop: '128px'
        }}
      >
        {filteredCommunityProducts.map(product => (
          <CommunityProductCard 
            key={product.id}
            product={product}
            onProductClick={handleProductClick}
          />
        ))}
      </div>

      {/* Create Listing FAB */}
      <button 
        onClick={() => setShowCreateListing(true)}
        className="fixed w-12 h-12 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        style={{ 
          backgroundColor: '#003F7F',
          bottom: '80px',
          right: '16px',
          boxShadow: '0 4px 12px rgba(0,63,127,0.3)'
        }}
      >
        <i className="ri-add-line text-2xl text-white"></i>
      </button>

      <BottomNavigation />

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: '#FEE2E2' }}
            >
              <i className="ri-alert-line text-3xl" style={{ color: '#EF4444' }}></i>
            </div>
            <h3 className="text-lg font-bold text-center mb-3" style={{ color: '#EF4444' }}>Important Warning</h3>
            <div className="space-y-3 mb-6">
              <p className="text-sm text-center leading-relaxed" style={{ color: '#666666' }}>
                <strong>DO NOT</strong> buy or sell medications, counterfeit products, or illicit items from or to members in this community.
              </p>
              <p className="text-sm text-center leading-relaxed" style={{ color: '#666666' }}>
                Doing so will result in <strong>immediate suspension</strong> of your account and <strong>legal action</strong> will be taken.
              </p>
              <div className="bg-red-50 rounded-xl p-3 mt-3">
                <p className="text-xs text-center font-semibold" style={{ color: '#EF4444' }}>
                  ⚠️ This is a safe community. Help us keep it that way.
                </p>
              </div>
            </div>
            <button 
              onClick={() => setShowWarning(false)}
              className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#EF4444' }}
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <CommunityProductDetailModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Create Listing Modal */}
      {showCreateListing && (
        <CreateListingModal onClose={() => setShowCreateListing(false)} />
      )}

      {/* Search Modal */}
      {showSearch && (
        <SearchModal 
          onClose={() => setShowSearch(false)}
          activeTab="community"
        />
      )}

      {/* Filter Modal */}
      {showFilter && (
        <FilterModal 
          onClose={() => setShowFilter(false)}
          activeTab="community"
        />
      )}
    </div>
  );
};

export default MarketplacePage;
