import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface CommunityProductDetailModalProps {
  product: {
    id: number;
    name: string;
    price?: number;
    isDonating: boolean;
    condition: string;
    location: string;
    description: string;
    image: string;
    seller: {
      id: number;
      name: string;
      avatar: string;
      memberSince: string;
    };
  };
  onClose: () => void;
}

const CommunityProductDetailModal = ({ product, onClose }: CommunityProductDetailModalProps) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);
  const [message, setMessage] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [showShareKinsModal, setShowShareKinsModal] = useState(false);

  // Mock kins data for sharing
  const mockKins = [
    { id: 1, name: 'Sarah Mwangi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=kin1&orientation=squarish' },
    { id: 2, name: 'John Kamau', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=kin2&orientation=squarish' },
    { id: 3, name: 'Grace Achieng', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=kin3&orientation=squarish' },
    { id: 4, name: 'David Njoroge', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=kin4&orientation=squarish' },
    { id: 5, name: 'Lucy Wambui', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20photo&width=100&height=100&seq=kin5&orientation=squarish' }
  ];

  const handleChatWithSeller = () => {
    if (message.trim()) {
      // Navigate to chat with pre-filled message and product reference
      navigate('/messages', { 
        state: { 
          recipientId: product.seller.id,
          recipientName: product.seller.name,
          recipientAvatar: product.seller.avatar,
          productReference: {
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            isDonating: product.isDonating
          },
          initialMessage: message
        } 
      });
    }
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleShareWithKins = () => {
    setShowShareModal(false);
    setShowShareKinsModal(true);
  };

  const handleShareWithKin = (kinName: string) => {
    setShowShareKinsModal(false);
    showSuccessToast(`Shared with ${kinName}!`);
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/marketplace/product/${product.id}`;
    navigator.clipboard.writeText(link);
    setShowShareModal(false);
    showSuccessToast('Link copied to clipboard!');
  };

  const handleShareOutside = async () => {
    const shareData = {
      title: product.name,
      text: `Check out this item: ${product.name}`,
      url: `${window.location.origin}/marketplace/product/${product.id}`
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShowShareModal(false);
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      handleCopyLink();
    }
  };

  const showSuccessToast = (message: string) => {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-lg text-sm font-semibold text-white z-[100]';
    toast.style.backgroundColor = '#22C55E';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 200ms';
      setTimeout(() => document.body.removeChild(toast), 200);
    }, 2000);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    showSuccessToast(isSaved ? 'Removed from saved' : 'Saved successfully!');
  };

  const handleReport = () => {
    if (reportReason) {
      setShowReportModal(false);
      showSuccessToast('Report submitted. Thank you!');
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end" onClick={onClose}>
        <div 
          className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <div className="sticky top-0 bg-white z-10 px-4 py-3 flex justify-end">
            <button 
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-close-line text-xl" style={{ color: '#666666' }}></i>
            </button>
          </div>

          {/* Image */}
          <div className="px-4 mb-4">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full rounded-2xl object-cover"
              style={{ height: '256px' }}
            />
          </div>

          {/* Content */}
          <div className="px-4 pb-6">
            {/* Title */}
            <h2 className="text-lg font-bold mb-2" style={{ color: '#1F2937' }}>
              {product.name}
            </h2>

            {/* Price or Donating */}
            {product.isDonating ? (
              <div 
                className="inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3"
                style={{ backgroundColor: '#FFD700', color: '#FFFFFF' }}
              >
                Donating
              </div>
            ) : (
              <p className="text-2xl font-bold mb-3" style={{ color: '#FF1493' }}>
                KES {product.price?.toLocaleString()}
              </p>
            )}

            {/* Seller Info */}
            <div 
              className="flex items-center gap-3 p-3 rounded-xl mb-3"
              style={{ backgroundColor: '#F9FAFB' }}
            >
              <img 
                src={product.seller.avatar} 
                alt={product.seller.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>
                  {product.seller.name}
                </p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Member since {product.seller.memberSince}</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 mb-3">
              <i className="ri-map-pin-line text-base" style={{ color: '#003F7F' }}></i>
              <span className="text-sm" style={{ color: '#666666' }}>{product.location}</span>
            </div>

            {/* Condition */}
            <div className="flex items-center gap-2 mb-4">
              <i className="ri-checkbox-circle-line text-base" style={{ color: '#003F7F' }}></i>
              <span className="text-sm" style={{ color: '#666666' }}>
                Condition: <span className="font-semibold">{product.condition}</span>
              </span>
            </div>

            {/* Description */}
            <div className="mb-4">
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Description</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                {product.description}
              </p>
            </div>

            {/* Message Input */}
            <div className="mb-3">
              <label className="text-sm font-semibold mb-1 block" style={{ color: '#003F7F' }}>
                Message Seller
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi, I'm interested in this item..."
                className="w-full px-3 py-2.5 rounded-xl text-sm border resize-none"
                style={{ borderColor: '#E0E0E0' }}
                rows={3}
                maxLength={500}
              />
              <p className="text-xs text-right mt-1" style={{ color: '#9CA3AF' }}>
                {message.length}/500
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mb-3">
              <button 
                onClick={handleChatWithSeller}
                disabled={!message.trim()}
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                style={{ backgroundColor: message.trim() ? '#FF1493' : '#9CA3AF' }}
              >
                Chat with Seller
              </button>
              <button 
                onClick={handleSave}
                className="w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                style={{ border: '1px solid #E0E0E0' }}
              >
                <i 
                  className={isSaved ? 'ri-heart-fill' : 'ri-heart-line'}
                  style={{ color: isSaved ? '#FF1493' : '#9CA3AF', fontSize: '20px' }}
                ></i>
              </button>
              <button 
                onClick={handleShare}
                className="w-12 h-12 rounded-xl flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                style={{ border: '1px solid #E0E0E0' }}
              >
                <i className="ri-share-line" style={{ color: '#9CA3AF', fontSize: '20px' }}></i>
              </button>
            </div>

            {/* Report Listing */}
            <button
              onClick={() => setShowReportModal(true)}
              className="w-full text-center text-sm cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ color: '#EF4444' }}
            >
              Report Listing
            </button>
          </div>
        </div>
      </div>

      {/* Share Modal - CONSISTENT DESIGN */}
      {showShareModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowShareModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[60] p-4"
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Product</h3>
            <div className="space-y-2">
              <button
                onClick={handleShareWithKins}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFF0F8' }}
                >
                  <i className="ri-user-heart-line text-lg" style={{ color: '#FF1493' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share with Kins</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#E0F2FE' }}
                >
                  <i className="ri-file-copy-line text-lg" style={{ color: '#003F7F' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Copy Link</span>
              </button>
              <button
                onClick={handleShareOutside}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#F3F4F6' }}
                >
                  <i className="ri-share-forward-line text-lg" style={{ color: '#666666' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share Outside App</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Share with Kins Modal - CONSISTENT DESIGN */}
      {showShareKinsModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[70]"
            onClick={() => setShowShareKinsModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[70] p-4"
            style={{ maxHeight: '70vh' }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share with Kins</h3>
            <div className="overflow-y-auto space-y-2" style={{ maxHeight: 'calc(70vh - 80px)' }}>
              {mockKins.map(kin => (
                <button
                  key={kin.id}
                  onClick={() => handleShareWithKin(kin.name)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                  style={{ backgroundColor: '#F9F9F9' }}
                >
                  <img 
                    src={kin.avatar} 
                    alt={kin.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>{kin.name}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setShowReportModal(false)}>
          <div 
            className="bg-white rounded-2xl w-full max-w-sm p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold mb-3" style={{ color: '#003F7F' }}>Report Listing</h3>
            <p className="text-sm mb-3" style={{ color: '#666666' }}>
              Help us keep the community safe. Why are you reporting this listing?
            </p>
            <div className="space-y-2 mb-4">
              {['Inappropriate content', 'Misleading information', 'Scam or fraud', 'Item already sold', 'Other'].map(reason => (
                <button
                  key={reason}
                  onClick={() => setReportReason(reason)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm cursor-pointer active:scale-95 transition-transform"
                  style={{
                    backgroundColor: reportReason === reason ? '#FFF0F8' : '#F5F5F5',
                    color: reportReason === reason ? '#FF1493' : '#666666',
                    border: reportReason === reason ? '2px solid #FF1493' : 'none'
                  }}
                >
                  {reason}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ border: '1px solid #E0E0E0', color: '#666666' }}
              >
                Cancel
              </button>
              <button
                onClick={handleReport}
                disabled={!reportReason}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50 whitespace-nowrap"
                style={{ backgroundColor: '#EF4444' }}
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommunityProductDetailModal;
