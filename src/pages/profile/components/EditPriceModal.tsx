import { useState } from 'react';

interface EditPriceModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPrice: number;
  onSave: (newPrice: number) => void;
}

export default function EditPriceModal({ isOpen, onClose, currentPrice, onSave }: EditPriceModalProps) {
  const [price, setPrice] = useState(currentPrice.toString());

  if (!isOpen) return null;

  const handleSave = () => {
    const numPrice = parseFloat(price);
    if (numPrice > 0) {
      onSave(numPrice);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Edit Price</h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price ($)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">$</span>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-lg"
              placeholder="0.00"
              step="0.01"
              min="0"
            />
          </div>
          <p className="mt-2 text-sm text-gray-500">Enter the new price for your listing</p>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 whitespace-nowrap"
          >
            Save Price
          </button>
        </div>
      </div>
    </div>
  );
}
