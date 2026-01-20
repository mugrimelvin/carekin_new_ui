import { useState } from 'react';

interface FilterModalProps {
  onClose: () => void;
  activeTab: 'community' | 'vendor';
}

const FilterModal = ({ onClose, activeTab }: FilterModalProps) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [condition, setCondition] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const conditions = activeTab === 'community' 
    ? ['New', 'Like New', 'Good', 'Fair']
    : ['New', 'Refurbished'];

  const toggleCondition = (cond: string) => {
    if (condition.includes(cond)) {
      setCondition(condition.filter(c => c !== cond));
    } else {
      setCondition([...condition, cond]);
    }
  };

  const handleApply = () => {
    // Apply filters
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-lg text-sm font-semibold text-white z-[100]';
    toast.style.backgroundColor = '#22C55E';
    toast.textContent = 'Filters applied!';
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 200ms';
      setTimeout(() => document.body.removeChild(toast), 200);
    }, 2000);
    
    onClose();
  };

  const handleReset = () => {
    setPriceRange([0, 50000]);
    setCondition([]);
    setLocation('');
    setSortBy('newest');
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={onClose}>
      <div 
        className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b" style={{ borderColor: '#E0E0E0' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold" style={{ color: '#003F7F' }}>Filters</h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-close-line text-xl" style={{ color: '#666666' }}></i>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4 space-y-6">
          {/* Sort By */}
          <div>
            <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Sort By</h3>
            <div className="space-y-2">
              {[
                { value: 'newest', label: 'Newest First' },
                { value: 'price-low', label: 'Price: Low to High' },
                { value: 'price-high', label: 'Price: High to Low' },
                { value: 'popular', label: 'Most Popular' }
              ].map(option => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm cursor-pointer active:scale-95 transition-transform"
                  style={{
                    backgroundColor: sortBy === option.value ? '#FFF0F8' : '#F5F5F5',
                    color: sortBy === option.value ? '#FF1493' : '#666666',
                    border: sortBy === option.value ? '2px solid #FF1493' : 'none'
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Price Range (KES)</h3>
            <div className="flex items-center gap-3 mb-3">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                className="flex-1 px-3 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: '#E0E0E0' }}
                placeholder="Min"
              />
              <span style={{ color: '#9CA3AF' }}>-</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="flex-1 px-3 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: '#E0E0E0' }}
                placeholder="Max"
              />
            </div>
          </div>

          {/* Condition */}
          <div>
            <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Condition</h3>
            <div className="flex flex-wrap gap-2">
              {conditions.map(cond => (
                <button
                  key={cond}
                  onClick={() => toggleCondition(cond)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{
                    backgroundColor: condition.includes(cond) ? '#FF1493' : '#F5F5F5',
                    color: condition.includes(cond) ? '#FFFFFF' : '#666666'
                  }}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          {activeTab === 'community' && (
            <div>
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Location</h3>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: '#E0E0E0' }}
                placeholder="Enter city or area"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t px-4 py-3 flex gap-2" style={{ borderColor: '#E0E0E0' }}>
          <button
            onClick={handleReset}
            className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ border: '1px solid #E0E0E0', color: '#666666' }}
          >
            Reset
          </button>
          <button
            onClick={handleApply}
            className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ backgroundColor: '#FF1493' }}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
