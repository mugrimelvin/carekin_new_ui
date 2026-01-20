import { useState } from 'react';

interface EditStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStock: number;
  onSave: (newStock: number) => void;
}

export default function EditStockModal({ isOpen, onClose, currentStock, onSave }: EditStockModalProps) {
  const [stock, setStock] = useState(currentStock.toString());

  if (!isOpen) return null;

  const handleSave = () => {
    const numStock = parseInt(stock);
    if (numStock >= 0) {
      onSave(numStock);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Update Stock</h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Stock
          </label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-lg"
            placeholder="0"
            min="0"
          />
          <p className="mt-2 text-sm text-gray-500">Enter the number of items available</p>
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
            Update Stock
          </button>
        </div>
      </div>
    </div>
  );
}
