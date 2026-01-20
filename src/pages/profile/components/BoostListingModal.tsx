import { useState } from 'react';

interface BoostListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingTitle: string;
  onBoost: (duration: number) => void;
}

export default function BoostListingModal({ isOpen, onClose, listingTitle, onBoost }: BoostListingModalProps) {
  const [selectedDuration, setSelectedDuration] = useState(7);

  if (!isOpen) return null;

  const boostOptions = [
    { days: 3, price: 4.99, views: '500+' },
    { days: 7, price: 8.99, views: '1,500+', popular: true },
    { days: 14, price: 14.99, views: '3,500+' },
    { days: 30, price: 24.99, views: '8,000+' }
  ];

  const handleBoost = () => {
    onBoost(selectedDuration);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Boost Listing</h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-600">{listingTitle}</p>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 text-teal-600 mb-2">
              <i className="ri-rocket-line text-xl"></i>
              <span className="font-medium">Boost Benefits</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <i className="ri-check-line text-teal-500 mt-0.5"></i>
                <span>Appear at the top of search results</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="ri-check-line text-teal-500 mt-0.5"></i>
                <span>Get featured in category pages</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="ri-check-line text-teal-500 mt-0.5"></i>
                <span>Reach more potential buyers</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            {boostOptions.map((option) => (
              <button
                key={option.days}
                onClick={() => setSelectedDuration(option.days)}
                className={`w-full p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedDuration === option.days
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200 hover:border-teal-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedDuration === option.days
                        ? 'border-teal-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedDuration === option.days && (
                        <div className="w-3 h-3 rounded-full bg-teal-500"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">{option.days} Days</span>
                        {option.popular && (
                          <span className="px-2 py-0.5 bg-teal-500 text-white text-xs rounded-full whitespace-nowrap">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">{option.views} estimated views</span>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-900">${option.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleBoost}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-medium hover:from-teal-600 hover:to-teal-700 whitespace-nowrap"
          >
            Boost Now
          </button>
        </div>
      </div>
    </div>
  );
}
