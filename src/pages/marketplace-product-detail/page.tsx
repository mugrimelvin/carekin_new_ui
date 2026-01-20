import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const MarketplaceProductDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  // Mock product data
  const product = {
    id: 1,
    name: 'Soft Chemotherapy Beanie',
    price: 800,
    condition: 'New',
    description: 'Comfortable and breathable chemotherapy beanie made from soft cotton fabric. Perfect for sensitive scalps during treatment. Machine washable and comes in multiple colors.',
    location: 'Nairobi',
    seller: {
      name: 'Sarah K.',
      memberSince: 'Jan 2024',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20woman%20portrait%20on%20clean%20white%20background%2C%20friendly%20smile%2C%20centered%20composition&width=200&height=200&seq=seller1&orientation=squarish'
    },
    images: [
      'https://readdy.ai/api/search-image?query=soft%20chemotherapy%20beanie%20cap%20on%20clean%20white%20background%2C%20product%20photography%2C%20comfortable%20fabric%2C%20centered%20composition&width=600&height=600&seq=chemo1a&orientation=squarish',
      'https://readdy.ai/api/search-image?query=soft%20chemotherapy%20beanie%20side%20view%20on%20clean%20white%20background%2C%20product%20photography%2C%20comfortable%20fabric&width=600&height=600&seq=chemo1b&orientation=squarish',
      'https://readdy.ai/api/search-image?query=soft%20chemotherapy%20beanie%20back%20view%20on%20clean%20white%20background%2C%20product%20photography%2C%20comfortable%20fabric&width=600&height=600&seq=chemo1c&orientation=squarish'
    ],
    category: 'Medical',
    type: 'patient'
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Breathable Headscarf',
      price: 600,
      image: 'https://readdy.ai/api/search-image?query=breathable%20turban%20headscarf%20on%20clean%20white%20background%2C%20product%20photography%2C%20soft%20fabric%2C%20centered%20composition&width=300&height=300&seq=chemo2&orientation=squarish'
    },
    {
      id: 3,
      name: 'Cotton Sleep Cap',
      price: 450,
      image: 'https://readdy.ai/api/search-image?query=cotton%20sleep%20cap%20on%20clean%20white%20background%2C%20product%20photography%2C%20soft%20fabric%2C%20centered%20composition&width=300&height=300&seq=cap1&orientation=squarish'
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={() => navigate(-1)} 
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setShowShareModal(true)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-share-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
          <button className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
            <i className="ri-heart-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="pt-11">
        <div className="relative aspect-square bg-gray-100">
          <img 
            src={product.images[currentImageIndex]} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className="w-1.5 h-1.5 rounded-full transition-all cursor-pointer"
                style={{ 
                  backgroundColor: currentImageIndex === index ? '#FF1493' : 'rgba(255,255,255,0.6)' 
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 py-3">
        {/* Seller Info */}
        <div className="flex items-center gap-2 mb-3">
          <img 
            src={product.seller.avatar} 
            alt={product.seller.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{product.seller.name}</p>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>Member since {product.seller.memberSince}</p>
          </div>
        </div>

        {/* Title & Price */}
        <h1 className="text-lg font-bold mb-1" style={{ color: '#1F2937' }}>{product.name}</h1>
        <div className="flex items-center gap-2 mb-2">
          <p className="text-xl font-bold" style={{ color: '#FF1493' }}>KES {product.price.toLocaleString()}</p>
          <span 
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: '#F0E6FF', color: '#003F7F' }}
          >
            {product.condition}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mb-3">
          <i className="ri-map-pin-line text-sm" style={{ color: '#9CA3AF' }}></i>
          <span className="text-xs" style={{ color: '#9CA3AF' }}>{product.location}</span>
        </div>

        {/* Description */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-1" style={{ color: '#003F7F' }}>Description</h3>
          <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{product.description}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-3">
          <button 
            onClick={() => setShowChatModal(true)}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform"
            style={{ backgroundColor: '#FF1493' }}
          >
            Chat with Seller
          </button>
          <button 
            className="px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform"
            style={{ border: '1px solid #E0E0E0', color: '#666666' }}
          >
            Save
          </button>
        </div>

        {/* Report Link */}
        <button 
          onClick={() => setShowReportModal(true)}
          className="text-xs underline cursor-pointer"
          style={{ color: '#EF4444' }}
        >
          Report Listing
        </button>

        {/* Related Items */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold mb-3" style={{ color: '#003F7F' }}>Related Items</h3>
          <div className="grid grid-cols-2 gap-2">
            {relatedProducts.map((item) => (
              <div 
                key={item.id}
                onClick={() => navigate(`/marketplace/product/${item.id}`)}
                className="bg-white rounded-xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
              >
                <div className="aspect-square bg-gray-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-2">
                  <p className="text-xs font-semibold mb-0.5 line-clamp-2" style={{ color: '#1F2937' }}>{item.name}</p>
                  <p className="text-sm font-bold" style={{ color: '#FF1493' }}>KES {item.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Customer Reviews</h3>
            <button
              onClick={() => navigate(`/product-reviews?id=${id}`)}
              className="text-teal-600 text-sm font-medium"
            >
              View All
            </button>
          </div>
        </div>
      </div>

      {/* Share Modal - VERSION 108 STYLE */}
      {showShareModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowShareModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Product</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowShareModal(false);
                }}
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
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setShowShareModal(false);
                }}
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
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: product.name,
                      url: window.location.href
                    });
                  }
                  setShowShareModal(false);
                }}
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

      {/* Report Modal */}
      {showReportModal && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowReportModal(false)}
        >
          <div 
            className="bg-white w-full max-w-sm rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-bold mb-3" style={{ color: '#003F7F' }}>Report Listing</h3>
            <p className="text-sm mb-4" style={{ color: '#666666' }}>Why are you reporting this listing?</p>
            <div className="space-y-2 mb-4">
              {['Inappropriate content', 'Misleading information', 'Spam', 'Other'].map((reason) => (
                <button 
                  key={reason}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm cursor-pointer active:scale-95"
                  style={{ backgroundColor: '#F5F5F5', color: '#666666' }}
                >
                  {reason}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setShowReportModal(false)}
              className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95"
              style={{ border: '1px solid #E0E0E0', color: '#666666' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && (
        <ChatModal 
          product={product}
          onClose={() => setShowChatModal(false)}
        />
      )}
    </div>
  );
};

// Chat Modal Component
const ChatModal = ({ product, onClose }: any) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hi! I'm interested in the ${product.name}`,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: message,
        sender: 'me',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
      setMessage('');
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div 
        className="px-4 py-2.5 flex items-center gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={onClose}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <img 
          src={product.seller.avatar} 
          alt={product.seller.name}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{product.seller.name}</p>
          <p className="text-xs" style={{ color: '#9CA3AF' }}>Online</p>
        </div>
      </div>

      {/* Product Reference */}
      <div 
        className="mx-4 mt-3 p-2 rounded-xl flex items-center gap-2"
        style={{ backgroundColor: '#F5F5F5' }}
      >
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold truncate" style={{ color: '#1F2937' }}>{product.name}</p>
          <p className="text-xs font-bold" style={{ color: '#FF1493' }}>KES {product.price.toLocaleString()}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className="max-w-[75%]">
              <div 
                className="px-3 py-2 rounded-2xl"
                style={{
                  backgroundColor: msg.sender === 'me' ? '#003F7F' : '#F5F5F5',
                  color: msg.sender === 'me' ? '#FFFFFF' : '#1F2937',
                  borderBottomRightRadius: msg.sender === 'me' ? '4px' : '16px',
                  borderBottomLeftRadius: msg.sender === 'me' ? '16px' : '4px'
                }}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
              <p className="text-xs text-center mt-0.5" style={{ color: '#9CA3AF' }}>{msg.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div 
        className="px-4 py-3 flex items-center gap-2"
        style={{ borderTop: '1px solid #F0F0F0' }}
      >
        <input 
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full text-sm"
          style={{ backgroundColor: '#F5F5F5', border: 'none', outline: 'none' }}
        />
        <button 
          onClick={handleSend}
          disabled={!message.trim()}
          className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: message.trim() ? '#FF1493' : '#CCCCCC' }}
        >
          <i className="ri-send-plane-fill text-base text-white"></i>
        </button>
      </div>
    </div>
  );
};

export default MarketplaceProductDetailPage;
