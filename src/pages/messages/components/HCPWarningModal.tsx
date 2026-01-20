import { memo } from 'react';

interface HCPWarningModalProps {
  onConfirm: () => void;
}

const HCPWarningModal = memo(({ onConfirm }: HCPWarningModalProps) => {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
      style={{ animation: 'fadeIn 200ms ease-in' }}
    >
      <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col items-center mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#E6F7FF' }}>
            <i className="ri-shield-check-line text-2xl" style={{ color: '#003F7F' }}></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>
            Privacy Notice
          </h2>
          <p className="text-sm text-gray-600 text-center leading-relaxed">
            Please do NOT share any health records or personal health information via this app. We encourage you to share such information in person with your healthcare provider.
          </p>
        </div>
        <button
          onClick={onConfirm}
          className="w-full py-3 rounded-full text-white font-medium cursor-pointer active:scale-95 transition-transform"
          style={{ backgroundColor: '#FF1493' }}
        >
          I Understand
        </button>
      </div>
    </div>
  );
});

HCPWarningModal.displayName = 'HCPWarningModal';

export default HCPWarningModal;
