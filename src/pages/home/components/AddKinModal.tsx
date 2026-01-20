import { useState, useRef, useEffect } from 'react';

interface AddKinModalProps {
  author?: { name: string; image: string };
  kinName?: string;
  onClose: () => void;
  onRequestSent?: () => void;
  onSubmit?: (reason: string) => void;
}

const AddKinModal = ({ author, kinName, onClose, onRequestSent, onSubmit }: AddKinModalProps) => {
  const [reason, setReason] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Get the name from either author or kinName prop
  const displayName = author?.name || kinName || 'this person';
  const displayImage = author?.image || 'https://readdy.ai/api/search-image?query=person%20silhouette%20avatar%20placeholder&width=200&height=200&seq=defaultkin&orientation=squarish';

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [reason]);

  const handleSend = () => {
    if (reason.trim()) {
      setShowSuccess(true);
      
      // Call the appropriate callback
      if (onSubmit) {
        onSubmit(reason);
      }
      if (onRequestSent) {
        onRequestSent();
      }
      
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
            <i className="ri-check-line text-3xl" style={{ color: '#22C55E' }}></i>
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#1F2937' }}>Request Sent!</h3>
          <p className="text-sm" style={{ color: '#666666' }}>
            Your connection request has been sent to {displayName}. You'll be notified when they respond.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="rounded-3xl w-full max-w-sm" style={{ backgroundColor: '#FFF0F8' }}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <h2 className="text-lg font-bold" style={{ color: '#1F2937' }}>Connect with {displayName}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-close-line text-xl" style={{ color: '#6B7280' }}></i>
          </button>
        </div>

        {/* Author Info */}
        <div className="flex items-center gap-3 p-6">
          <img
            alt={displayName}
            className="w-10 h-10 rounded-full object-cover"
            src={displayImage}
          />
          <div>
            <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{displayName}</h3>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>Community Member</p>
          </div>
        </div>

        {/* Reason Input with Send Button Inside */}
        <div className="p-6 pt-4">
          <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>
            Why would you like to connect?
          </label>
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={reason}
              onChange={(e) => {
                if (e.target.value.length <= 200) {
                  setReason(e.target.value);
                }
              }}
              placeholder="I'd love to connect because..."
              className="w-full px-4 py-3 pr-12 border rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none overflow-hidden bg-white"
              style={{ 
                borderColor: '#E0E0E0',
                minHeight: '80px',
                lineHeight: '20px'
              }}
              rows={1}
            />
            {/* Send Button Inside Textarea */}
            <button
              onClick={handleSend}
              disabled={!reason.trim()}
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
              style={{
                backgroundColor: '#FF1493'
              }}
            >
              <i className="ri-send-plane-fill text-lg text-white"></i>
            </button>
          </div>
          <div className="flex justify-between items-center mt-2 px-1">
            <span className="text-xs" style={{ color: '#9CA3AF' }}>
              Share why you'd like to connect. Be genuine and respectful💙
            </span>
            <span className="text-xs" style={{ color: '#9CA3AF' }}>{reason.length}/200</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddKinModal;
