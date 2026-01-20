interface RemoveKinModalProps {
  isOpen: boolean;
  onClose: () => void;
  kinName: string;
  onConfirm: () => void;
}

export default function RemoveKinModal({ isOpen, onClose, kinName, onConfirm }: RemoveKinModalProps) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="p-6">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <i className="ri-user-unfollow-line text-3xl text-red-500"></i>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Remove Kin?
          </h3>
          
          <p className="text-gray-600 text-center mb-6">
            Are you sure you want to remove <span className="font-semibold">{kinName}</span> from your kins? 
            You won't see their posts and they won't see yours.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 px-6 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 whitespace-nowrap"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
