import { useEffect } from 'react';

interface CustomAlertProps {
  title?: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
  onClose: () => void;
}

const CustomAlert = ({ title, message, type = 'info', onClose }: CustomAlertProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return { icon: 'ri-checkbox-circle-line', color: 'text-teal-600', bg: 'bg-teal-100' };
      case 'warning':
        return { icon: 'ri-alert-line', color: 'text-amber-600', bg: 'bg-amber-100' };
      case 'error':
        return { icon: 'ri-error-warning-line', color: 'text-rose-600', bg: 'bg-rose-100' };
      default:
        return { icon: 'ri-information-line', color: 'text-blue-600', bg: 'bg-blue-100' };
    }
  };

  const iconConfig = getIcon();

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl w-full max-w-sm shadow-2xl animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 space-y-4">
          {/* Icon */}
          <div className="flex justify-center">
            <div className={`w-16 h-16 flex items-center justify-center ${iconConfig.bg} rounded-full`}>
              <i className={`${iconConfig.icon} text-3xl ${iconConfig.color}`}></i>
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-2">
            {title && (
              <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            )}
            <p className="text-gray-600 leading-relaxed">{message}</p>
          </div>

          {/* Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-teal-600 text-white rounded-xl font-medium hover:bg-teal-700 active:scale-95 transition-all whitespace-nowrap"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomAlert;
