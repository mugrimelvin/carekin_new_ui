import React from 'react';
import CustomModal from './CustomModal';

interface CustomConfirmProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

const CustomConfirm: React.FC<CustomConfirmProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'info'
}) => {
  const iconMap = {
    danger: { icon: 'ri-error-warning-line', color: '#EF4444', bg: '#FEE2E2' },
    warning: { icon: 'ri-alert-line', color: '#F59E0B', bg: '#FEF3C7' },
    info: { icon: 'ri-information-line', color: '#3B82F6', bg: '#DBEAFE' }
  };

  const config = iconMap[type];

  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: config.bg }}
          >
            <i className={`${config.icon} text-2xl`} style={{ color: config.color }}></i>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{message}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 cursor-pointer whitespace-nowrap transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 px-4 py-2.5 text-white rounded-lg font-medium cursor-pointer whitespace-nowrap transition-colors"
            style={{ 
              backgroundColor: type === 'danger' ? '#EF4444' : type === 'warning' ? '#F59E0B' : '#3B82F6' 
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </CustomModal>
  );
};

export default CustomConfirm;
