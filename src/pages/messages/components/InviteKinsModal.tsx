import { memo, useState } from 'react';

interface InviteKinsModalProps {
  onConfirm: (names: string) => void;
  onClose: () => void;
}

const InviteKinsModal = memo(({ onConfirm, onClose }: InviteKinsModalProps) => {
  const [names, setNames] = useState('');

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
            <i className="ri-user-add-line text-2xl" style={{ color: '#FF1493' }}></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>
            Invite Kins
          </h2>
          <p className="text-sm text-gray-600 text-center mb-4">
            Enter their names to add them to this group
          </p>
        </div>
        <textarea
          value={names}
          onChange={(e) => setNames(e.target.value)}
          placeholder="Enter kins' names (comma-separated)"
          className="w-full p-3 border border-gray-300 rounded-2xl text-sm resize-none scrollbar-hide mb-4"
          style={{ minHeight: '80px', maxHeight: '120px' }}
        />
        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              if (names.trim()) {
                onConfirm(names);
                onClose();
              }
            }}
            className="w-full py-3 rounded-full text-white font-medium cursor-pointer active:scale-95 transition-transform"
            style={{ backgroundColor: '#FF1493' }}
          >
            Send Invitations
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer active:scale-95 transition-transform"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
});

InviteKinsModal.displayName = 'InviteKinsModal';

export default InviteKinsModal;
