import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Provider {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  reviews: number;
  location: string;
  verified: boolean;
  nextAvailable: string;
}

interface ProviderSearchModalProps {
  onClose: () => void;
  onSelectProvider: (provider: Provider) => void;
}

const ProviderSearchModal = ({ onClose, onSelectProvider }: ProviderSearchModalProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = [
    'All',
    'Oncology',
    'Psychology',
    'Nutrition',
    'Physical Therapy',
    'Cardiology',
    'General Practice'
  ];

  const providers: Provider[] = [
    {
      id: 'p1',
      name: 'Dr. Emily Wanjiru',
      specialty: 'Clinical Psychologist',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20psychologist%20portrait%20warm%20friendly%20medical%20setting&width=200&height=200&seq=psych1x&orientation=squarish',
      rating: 4.9,
      reviews: 127,
      location: 'Nairobi Hospital',
      verified: true,
      nextAvailable: 'Tomorrow, 10:00 AM'
    },
    {
      id: 'p2',
      name: 'Dr. James Omondi',
      specialty: 'Nutritionist',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20nutritionist%20portrait%20confident%20friendly%20medical%20setting&width=200&height=200&seq=nutri1x&orientation=squarish',
      rating: 4.8,
      reviews: 98,
      location: 'Aga Khan Hospital',
      verified: true,
      nextAvailable: 'Today, 3:00 PM'
    },
    {
      id: 'p3',
      name: 'Dr. Grace Muthoni',
      specialty: 'Physical Therapist',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20therapist%20portrait%20warm%20caring%20medical%20setting&width=200&height=200&seq=physio1x&orientation=squarish',
      rating: 4.9,
      reviews: 156,
      location: 'Karen Hospital',
      verified: true,
      nextAvailable: 'Tomorrow, 2:00 PM'
    },
    {
      id: 'p4',
      name: 'Dr. Peter Kamau',
      specialty: 'Oncology Counselor',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20counselor%20portrait%20compassionate%20professional%20medical%20setting&width=200&height=200&seq=counsel1x&orientation=squarish',
      rating: 5.0,
      reviews: 203,
      location: 'Kenyatta National Hospital',
      verified: true,
      nextAvailable: 'Today, 4:30 PM'
    },
    {
      id: 'p5',
      name: 'Dr. Sarah Njeri',
      specialty: 'Oncologist',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20oncologist%20portrait%20confident%20caring%20medical%20setting&width=200&height=200&seq=onco1x&orientation=squarish',
      rating: 4.9,
      reviews: 189,
      location: 'Nairobi Hospital',
      verified: true,
      nextAvailable: 'Tomorrow, 9:00 AM'
    },
    {
      id: 'p6',
      name: 'Dr. Michael Otieno',
      specialty: 'Cardiologist',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20male%20cardiologist%20portrait%20professional%20friendly%20medical%20setting&width=200&height=200&seq=cardio1x&orientation=squarish',
      rating: 4.7,
      reviews: 142,
      location: 'Aga Khan Hospital',
      verified: true,
      nextAvailable: 'Tomorrow, 11:00 AM'
    }
  ];

  const filteredProviders = providers.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || provider.specialty.includes(selectedSpecialty);
    return matchesSearch && matchesSpecialty;
  });

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div className="fixed inset-0 bg-white z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: '#F0F0F0' }}>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95"
          >
            <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
          </button>
          <h2 className="text-lg font-bold flex-1" style={{ color: '#003F7F' }}>
            Find Healthcare Provider
          </h2>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-3 border-b" style={{ borderColor: '#F0F0F0' }}>
          <div className="relative">
            <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-lg" style={{ color: '#9CA3AF' }}></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or specialty..."
              className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border focus:outline-none"
              style={{ borderColor: '#E0E0E0', backgroundColor: '#F9FAFB' }}
            />
          </div>
        </div>

        {/* Specialty Filter */}
        <div className="px-4 py-3 border-b" style={{ borderColor: '#F0F0F0' }}>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedSpecialty(specialty)}
                className="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
                style={{
                  backgroundColor: selectedSpecialty === specialty ? '#003F7F' : '#F3F4F6',
                  color: selectedSpecialty === specialty ? '#FFFFFF' : '#666666'
                }}
              >
                {specialty}
              </button>
            ))}
          </div>
        </div>

        {/* Providers List */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          <p className="text-xs font-semibold mb-3" style={{ color: '#9CA3AF' }}>
            {filteredProviders.length} PROVIDERS FOUND
          </p>
          <div className="space-y-3">
            {filteredProviders.map((provider) => (
              <button
                key={provider.id}
                onClick={() => {
                  onSelectProvider(provider);
                  onClose();
                }}
                className="w-full bg-white rounded-xl p-4 cursor-pointer active:scale-98 transition-all"
                style={{ border: '1px solid #F0F0F0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
              >
                <div className="flex gap-3">
                  <img
                    src={provider.avatar}
                    alt={provider.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold truncate" style={{ color: '#003F7F' }}>
                        {provider.name}
                      </h3>
                      {provider.verified && (
                        <i className="ri-verified-badge-fill text-base flex-shrink-0" style={{ color: '#3B82F6' }}></i>
                      )}
                    </div>
                    <p className="text-xs mb-2 truncate" style={{ color: '#666666' }}>
                      {provider.specialty}
                    </p>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center gap-1">
                        <i className="ri-star-fill text-sm" style={{ color: '#FBBF24' }}></i>
                        <span className="text-xs font-semibold" style={{ color: '#1F2937' }}>
                          {provider.rating}
                        </span>
                        <span className="text-xs" style={{ color: '#9CA3AF' }}>
                          ({provider.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <i className="ri-map-pin-line text-sm" style={{ color: '#9CA3AF' }}></i>
                        <span className="text-xs truncate" style={{ color: '#666666' }}>
                          {provider.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <i className="ri-calendar-line text-sm" style={{ color: '#22C55E' }}></i>
                      <span className="text-xs font-medium" style={{ color: '#22C55E' }}>
                        {provider.nextAvailable}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
};

export default ProviderSearchModal;
