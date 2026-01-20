import { memo } from 'react';

interface SuccessToastProps {
  message: string;
  onClose: () => void;
}

const SuccessToast = memo(({ message, onClose }: SuccessToastProps) => {
  return (
    <div
      className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
      style={{ backgroundColor: '#00C853', animation: 'fadeIn 200ms ease-in' }}
    >
      <i className="ri-check-line text-lg text-white"></i>
      <span className="text-sm font-medium text-white">{message}</span>
    </div>
  );
});

SuccessToast.displayName = 'SuccessToast';

export default SuccessToast;
