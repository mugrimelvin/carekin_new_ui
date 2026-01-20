import { memo } from 'react';

interface ShareGroupModalProps {
  onShareWithKins: () => void;
  onCopyLink: () => void;
  onShareOutside: () => void;
  onClose: () => void;
}

const ShareGroupModal = memo(({ onShareWithKins, onCopyLink, onShareOutside, onClose }: ShareGroupModalProps) => {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-end"
      onClick={onClose}
      style={{ animation: 'fadeIn 200ms ease-in' }}
    >
      <div
        className="w-full bg-white rounded-t-3xl p-6 shadow-xl"
        style={{ animation: 'slideUp 300ms ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>
          Share Group
        </h2>
        <div className="space-y-3 mb-4">
          <div
            onClick={() => {
              onShareWithKins();
              onClose();
            }}
            className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 rounded-xl active:scale-95 transition-all"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6E6FA' }}>
              <i className="ri-user-line text-xl" style={{ color: '#6B46C1' }}></i>
            </div>
            <span className="text-sm font-medium">Share with Kins</span>
          </div>
          <div
            onClick={() => {
              onCopyLink();
              onClose();
            }}
            className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 rounded-xl active:scale-95 transition-all"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6E6FA' }}>
              <i className="ri-link text-xl" style={{ color: '#6B46C1' }}></i>
            </div>
            <span className="text-sm font-medium">Copy Link</span>
          </div>
          <div
            onClick={() => {
              onShareOutside();
              onClose();
            }}
            className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50 rounded-xl active:scale-95 transition-all"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E6E6FA' }}>
              <i className="ri-share-line text-xl" style={{ color: '#6B46C1' }}></i>
            </div>
            <span className="text-sm font-medium">Share Outside App</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-full py-3 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer active:scale-95 transition-transform"
        >
          Cancel
        </button>
      </div>
    </div>
  );
});

ShareGroupModal.displayName = 'ShareGroupModal';

export default ShareGroupModal;
