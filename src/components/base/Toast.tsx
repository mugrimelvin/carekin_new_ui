import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

const Toast = ({ message, type = 'success', onClose, duration = 2000 }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';

  return (
    <div className={`fixed top-20 left-4 right-4 ${bgColor} text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-3 z-50 animate-slide-down`}>
      {type === 'success' && <i className="ri-check-line text-xl"></i>}
      {type === 'error' && <i className="ri-error-warning-line text-xl"></i>}
      {type === 'info' && <i className="ri-information-line text-xl"></i>}
      <span className="text-sm font-medium flex-1">{message}</span>
      <button onClick={onClose} className="w-6 h-6 flex items-center justify-center cursor-pointer">
        <i className="ri-close-line text-lg"></i>
      </button>
    </div>
  );
};

export default Toast;
