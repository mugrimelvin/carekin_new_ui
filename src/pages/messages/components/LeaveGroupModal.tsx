import { memo } from 'react';

interface LeaveGroupModalProps {
  groupName: string;
  onConfirm: () => void;
  onClose: () => void;
}

const LeaveGroupModal = memo(({ groupName, onConfirm, onClose }: LeaveGroupModalProps) => {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
      onClick={onClose}
      style={{ animation: 'fadeIn 200ms ease-in' }}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center mb-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#FFF0F8' }}>
            <i className="ri-user-unfollow-line text-2xl" style={{ color: '#FF1493' }}></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>
            Leave Group
          </h2>
          <p className="text-sm text-gray-600 text-center">
            Are you sure you want to leave {groupName}?
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer active:scale-95 transition-transform"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-3 rounded-full text-white font-medium cursor-pointer active:scale-95 transition-transform"
            style={{ backgroundColor: '#FF1493' }}
          >
            Leave Group
          </button>
        </div>
      </div>
    </div>
  );
});

LeaveGroupModal.displayName = 'LeaveGroupModal';

export default LeaveGroupModal;
