import React, { useEffect } from 'react';

interface SuccessMessageProps {
  isVisible: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({
  isVisible,
  message,
  onClose,
  duration = 3000
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slideDown">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 px-6 py-4 flex items-center gap-3 min-w-80">
        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
          <i className="ri-checkbox-circle-fill text-xl text-green-600"></i>
        </div>
        <p className="text-sm font-medium text-gray-900">{message}</p>
        <button
          onClick={onClose}
          className="ml-auto p-1 hover:bg-gray-100 rounded-full cursor-pointer"
        >
          <i className="ri-close-line text-gray-500"></i>
        </button>
      </div>
    </div>
  );
};

export default SuccessMessage;
