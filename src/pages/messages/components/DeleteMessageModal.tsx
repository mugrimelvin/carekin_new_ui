import { memo } from 'react';

interface DeleteMessageModalProps {
  isOwnMessage: boolean;
  onDeleteForMe: () => void;
  onDeleteForEveryone?: () => void;
  onClose: () => void;
}

const DeleteMessageModal = memo(({ isOwnMessage, onDeleteForMe, onDeleteForEveryone, onClose }: DeleteMessageModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFF0F8' }}>
            <i className="ri-delete-bin-line text-4xl" style={{ color: '#FF1493' }}></i>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>
          Delete message?
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 text-center mb-6">
          Choose how you want to delete this message
        </p>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={onDeleteForMe}
            className="w-full py-3 border-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ borderColor: '#E0E0E0', color: '#666666' }}
          >
            Delete for me
          </button>

          {isOwnMessage && onDeleteForEveryone && (
            <button
              onClick={onDeleteForEveryone}
              className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#FF1493' }}
            >
              Delete for everyone
            </button>
          )}

          <button
            onClick={onClose}
            className="w-full py-3 border-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ borderColor: '#E0E0E0', color: '#666666' }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
});

DeleteMessageModal.displayName = 'DeleteMessageModal';

export default DeleteMessageModal;
