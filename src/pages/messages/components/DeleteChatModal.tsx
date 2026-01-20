import { memo } from 'react';

interface DeleteChatModalProps {
  conversationName: string;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteChatModal = memo(({ conversationName, onClose, onDelete }: DeleteChatModalProps) => {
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
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <i className="ri-delete-bin-line text-2xl text-red-600"></i>
          </div>
          <h2 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>
            Delete Chat?
          </h2>
          <p className="text-sm text-gray-600 text-center">
            Are you sure you want to delete your conversation with {conversationName}? This action cannot be undone.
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
            onClick={onDelete}
            className="flex-1 py-3 rounded-full text-white font-medium cursor-pointer active:scale-95 transition-transform"
            style={{ backgroundColor: '#FF1493' }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
});

DeleteChatModal.displayName = 'DeleteChatModal';

export default DeleteChatModal;
