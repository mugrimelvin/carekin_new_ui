
import { useState } from 'react';

interface ReportUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  onReport: (reason: string, details: string) => void;
}

export default function ReportUserModal({ isOpen, onClose, userName, onReport }: ReportUserModalProps) {
  const [selectedReason, setSelectedReason] = useState('');
  const [details, setDetails] = useState('');

  if (!isOpen) return null;

  const reasons = [
    { id: 'spam', label: 'Spam or misleading', icon: 'ri-spam-line' },
    { id: 'inappropriate', label: 'Inappropriate content', icon: 'ri-alert-line' },
    { id: 'harassment', label: 'Harassment or bullying', icon: 'ri-user-forbid-line' },
    { id: 'fake', label: 'Fake account', icon: 'ri-user-unfollow-line' },
    { id: 'scam', label: 'Scam or fraud', icon: 'ri-error-warning-line' },
    { id: 'other', label: 'Other', icon: 'ri-more-line' }
  ];

  const handleSubmit = () => {
    if (selectedReason) {
      onReport(selectedReason, details);
      onClose();
      setSelectedReason('');
      setDetails('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[50vh] flex flex-col">
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900">Report & Block User</h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-600">Report {userName}</p>
          <div className="mt-2 bg-red-50 rounded-lg p-2">
            <p className="text-xs text-red-600">
              <i className="ri-information-line mr-1"></i>
              Reporting will automatically block this user
            </p>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Why are you reporting this user?
          </label>
          
          <div className="space-y-2 mb-4">
            {reasons.map((reason) => (
              <button
                key={reason.id}
                onClick={() => setSelectedReason(reason.id)}
                className={`w-full p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-3 ${
                  selectedReason === reason.id
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-red-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedReason === reason.id
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}>
                  {selectedReason === reason.id && (
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  )}
                </div>
                <i className={`${reason.icon} text-xl text-gray-600`}></i>
                <span className="font-medium text-gray-900">{reason.label}</span>
              </button>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional details (optional)
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
              rows={3}
              placeholder="Provide more information about this report..."
              maxLength={500}
            />
            <p className="mt-1 text-sm text-gray-500 text-right">{details.length}/500</p>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedReason}
            className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            Report & Block
          </button>
        </div>
      </div>
    </div>
  );
}
