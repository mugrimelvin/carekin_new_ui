import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const MarketplaceVendorProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('30 capsules');
  const [activeTab, setActiveTab] = useState('Description');
  const [showSellerModal, setShowSellerModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const product = {
    id: 7,
    name: 'Vitamin D3 Supplements',
    price: 1500,
    originalPrice: 2000,
    stock: 45,
    vendor: {
      name: 'HealthPlus Pharmacy',
      verified: true,
      rating: 4.8,
      reviews: 234,
      avatar: 'https://readdy.ai/api/search-image?query=modern%20pharmacy%20storefront%20logo%20clean%20professional%20medical%20design&width=200&height=200&seq=vendor1&orientation=squarish',
      location: 'Nairobi, Westlands',
      memberSince: 'Jan 2023',
      description: 'HealthPlus Pharmacy is a trusted healthcare provider offering quality medications and health products. We are committed to your wellness.',
      productsCount: 156,
      followers: 2341
    },
    images: [
      'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20supplement%2C%20centered%20composition&width=600&height=600&seq=vitd1a&orientation=squarish',
      'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20facts%20label%20on%20clean%20white%20background%2C%20product%20photography&width=600&height=600&seq=vitd1b&orientation=squarish'
    ],
    variants: ['30 capsules', '60 capsules', '90 capsules'],
    description: 'High-quality Vitamin D3 supplements to support bone health, immune function, and overall wellness. Each capsule contains 2000 IU of Vitamin D3.',
    specifications: {
      'Dosage': '2000 IU per capsule',
      'Form': 'Softgel capsules',
      'Ingredients': 'Vitamin D3 (Cholecalciferol), Olive Oil, Gelatin',
      'Storage': 'Store in a cool, dry place'
    }
  };

  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    navigate('/cart');
  };

  const handleBuyNow = () => {
    navigate('/checkout');
  };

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
          <button 
            onClick={() => navigate('/cart')}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-shopping-cart-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="pt-11">
        <div className="relative aspect-square bg-gray-100">
          <img 
            src={product.images[currentImageIndex]} 
            alt={product.name}
            className="w-full h-full object-cover cursor-pointer"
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
        {/* Vendor Badge - Clickable - SWAPPED POSITIONS */}
        <div 
          onClick={() => setShowSellerModal(true)}
          className="flex items-center gap-2 mb-2 cursor-pointer active:scale-98 transition-transform"
        >
          <span className="text-xs font-semibold" style={{ color: '#1F2937' }}>{product.vendor.name}</span>
          <div 
            className="px-2 py-0.5 rounded-full flex items-center gap-1"
            style={{ backgroundColor: '#E0F2FE' }}
          >
            <i className="ri-verified-badge-fill text-xs" style={{ color: '#0284C7' }}></i>
            <span className="text-xs font-medium" style={{ color: '#0284C7' }}>Verified Vendor</span>
          </div>
          <i className="ri-arrow-right-s-line text-base" style={{ color: '#9CA3AF' }}></i>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[1,2,3,4,5].map(star => (
              <i 
                key={star}
                className={star <= Math.floor(product.vendor.rating) ? 'ri-star-fill' : 'ri-star-line'}
                style={{ color: '#FFD700', fontSize: '14px' }}
              ></i>
            ))}
          </div>
          <span className="text-xs" style={{ color: '#666666' }}>
            {product.vendor.rating} ({product.vendor.reviews} reviews)
          </span>
        </div>

        {/* Title & Price */}
        <h1 className="text-base font-bold mb-2" style={{ color: '#003F7F' }}>{product.name}</h1>
        <div className="flex items-center gap-2 mb-3">
          <p className="text-xl font-bold" style={{ color: '#FF1493' }}>KES {product.price.toLocaleString()}</p>
          <p className="text-sm line-through" style={{ color: '#9CA3AF' }}>KES {product.originalPrice.toLocaleString()}</p>
          <span 
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
          >
            25% OFF
          </span>
        </div>

        {/* Stock Status */}
        <div className="flex items-center gap-1 mb-3">
          <i className="ri-checkbox-circle-fill text-sm" style={{ color: '#22C55E' }}></i>
          <span className="text-xs" style={{ color: '#22C55E' }}>{product.stock} in stock</span>
        </div>

        {/* Variants - CHANGED TO DARK BLUE */}
        <div className="mb-3">
          <label className="text-sm font-semibold mb-1.5 block" style={{ color: '#003F7F' }}>Select Size</label>
          <div className="flex gap-2">
            {product.variants.map(variant => (
              <button
                key={variant}
                onClick={() => setSelectedVariant(variant)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{
                  backgroundColor: selectedVariant === variant ? '#003F7F' : '#F5F5F5',
                  color: selectedVariant === variant ? '#FFFFFF' : '#666666'
                }}
              >
                {variant}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Stepper */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-1.5 block" style={{ color: '#003F7F' }}>Quantity</label>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              style={{ backgroundColor: '#F5F5F5' }}
            >
              <i className="ri-subtract-line text-base" style={{ color: '#003F7F' }}></i>
            </button>
            <span className="text-base font-semibold w-8 text-center" style={{ color: '#1F2937' }}>{quantity}</span>
            <button 
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              style={{ backgroundColor: '#F5F5F5' }}
            >
              <i className="ri-add-line text-base" style={{ color: '#003F7F' }}></i>
            </button>
            <span className="text-sm ml-auto" style={{ color: '#666666' }}>
              Total: <span className="font-bold" style={{ color: '#FF1493' }}>KES {totalPrice.toLocaleString()}</span>
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-3">
          <div className="flex gap-4 border-b" style={{ borderColor: '#F0F0F0' }}>
            {['Description', 'Specifications', 'Reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="pb-2 text-sm font-semibold cursor-pointer whitespace-nowrap"
                style={{
                  color: activeTab === tab ? '#003F7F' : '#9CA3AF',
                  borderBottom: activeTab === tab ? '2px solid #003F7F' : 'none'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-4">
          {activeTab === 'Description' && (
            <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{product.description}</p>
          )}
          {activeTab === 'Specifications' && (
            <div className="space-y-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b" style={{ borderColor: '#F0F0F0' }}>
                  <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>{key}</span>
                  <span className="text-sm" style={{ color: '#666666' }}>{value}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'Reviews' && (
            <div className="text-center py-6">
              <i className="ri-star-line text-3xl mb-2" style={{ color: '#9CA3AF' }}></i>
              <p className="text-sm" style={{ color: '#666666' }}>No reviews yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Action Buttons */}
      <div 
        className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3 flex gap-2"
        style={{ boxShadow: '0 -1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={handleAddToCart}
          className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ border: '1px solid #003F7F', color: '#003F7F' }}
        >
          Add to Cart
        </button>
        <button 
          onClick={handleBuyNow}
          className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ backgroundColor: '#FF1493' }}
        >
          Buy Now
        </button>
      </div>

      {/* Seller Detail Modal */}
      {showSellerModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowSellerModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 overflow-hidden"
            style={{ maxHeight: '70vh' }}
          >
            {/* Pull Handle */}
            <div className="flex justify-center py-2">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>

            <div className="overflow-y-auto px-4 pb-6" style={{ maxHeight: 'calc(70vh - 40px)' }}>
              {/* Seller Header */}
              <div className="flex items-start gap-3 mb-4">
                <img 
                  src={product.vendor.avatar}
                  alt={product.vendor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-bold" style={{ color: '#003F7F' }}>{product.vendor.name}</h3>
                    {product.vendor.verified && (
                      <i className="ri-verified-badge-fill text-base" style={{ color: '#0284C7' }}></i>
                    )}
                  </div>
                  <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>Member since {product.vendor.memberSince}</p>
                  <div className="flex items-center gap-1 mb-1">
                    <i className="ri-map-pin-line text-xs" style={{ color: '#9CA3AF' }}></i>
                    <span className="text-xs" style={{ color: '#666666' }}>{product.vendor.location}</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-3 rounded-xl" style={{ backgroundColor: '#F9FAFB' }}>
                  <p className="text-lg font-bold" style={{ color: '#003F7F' }}>{product.vendor.rating}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Rating</p>
                </div>
                <div className="text-center p-3 rounded-xl" style={{ backgroundColor: '#F9FAFB' }}>
                  <p className="text-lg font-bold" style={{ color: '#003F7F' }}>{product.vendor.productsCount}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Products</p>
                </div>
                <div className="text-center p-3 rounded-xl" style={{ backgroundColor: '#F9FAFB' }}>
                  <p className="text-lg font-bold" style={{ color: '#003F7F' }}>{product.vendor.followers}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Followers</p>
                </div>
              </div>

              {/* About */}
              <div className="mb-4">
                <h4 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>ABOUT</h4>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{product.vendor.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setShowSellerModal(false);
                    navigate('/messages', { 
                      state: { 
                        recipientName: product.vendor.name,
                        recipientAvatar: product.vendor.avatar,
                        isVendor: true
                      }
                    });
                  }}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ backgroundColor: '#003F7F' }}
                >
                  Message Seller
                </button>
                <button 
                  className="flex-1 py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ border: '1px solid #003F7F', color: '#003F7F' }}
                >
                  Follow
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Share Modal - CONSISTENT DESIGN */}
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
                  // Open share with kins modal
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
                    }).catch(() => {});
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
    </div>
  );
};

export default MarketplaceVendorProductPage;
