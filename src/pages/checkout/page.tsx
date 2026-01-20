import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string | undefined}>({
    fullName: undefined,
    phone: undefined,
    address: undefined,
    city: undefined
  });
  
  // Load cart items from localStorage
  const [cartItems, setCartItems] = useState<Array<{
    id: number;
    name: string;
    variant: string;
    price: number;
    quantity: number;
  }>>([]);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } catch (error) {
        console.error('Error parsing cart data:', error);
        // If cart is empty or invalid, redirect back to cart
        navigate('/cart');
      }
    } else {
      // No cart data, redirect to cart page
      navigate('/cart');
    }
  }, [navigate]);

  // Calculate totals based on actual cart data
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 200;
  const orderTotal = subtotal + deliveryFee;

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueToPayment = () => {
    if (validateForm()) {
      navigate('/checkout-payment', { 
        state: { 
          deliveryInfo: formData,
          total: orderTotal,
          cartItems: cartItems
        } 
      });
    }
  };

  // Show loading state while cart is being loaded
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-3" style={{ borderColor: '#FF1493', borderTopColor: 'transparent' }}></div>
          <p className="text-sm" style={{ color: '#666666' }}>Loading checkout...</p>
        </div>
      </div>
    );
  }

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
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Checkout</h1>
        <div className="w-9"></div>
      </div>

      {/* Content */}
      <div className="pt-14 px-4 space-y-4">
        {/* Delivery Address */}
        <div>
          <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Delivery Address</h2>
          <div className="space-y-3">
            <div>
              <input 
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: errors.fullName ? '#EF4444' : '#E0E0E0' }}
              />
              {errors.fullName && (
                <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.fullName}</p>
              )}
            </div>
            <div>
              <input 
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: errors.phone ? '#EF4444' : '#E0E0E0' }}
              />
              {errors.phone && (
                <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.phone}</p>
              )}
            </div>
            <div>
              <input 
                type="text"
                placeholder="Street Address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: errors.address ? '#EF4444' : '#E0E0E0' }}
              />
              {errors.address && (
                <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.address}</p>
              )}
            </div>
            <div>
              <input 
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl text-sm border"
                style={{ borderColor: errors.city ? '#EF4444' : '#E0E0E0' }}
              />
              {errors.city && (
                <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.city}</p>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div 
          className="bg-white rounded-xl p-4"
          style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
        >
          <h2 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Order Summary</h2>
          
          {/* Cart Items */}
          <div className="space-y-2 mb-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{item.name}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>{item.variant} × {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>
                  KES {(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div 
            className="border-t pt-3 space-y-2"
            style={{ borderColor: '#F0F0F0' }}
          >
            <div className="flex justify-between">
              <span className="text-sm" style={{ color: '#666666' }}>Subtotal</span>
              <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm" style={{ color: '#666666' }}>Delivery</span>
              <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {deliveryFee.toLocaleString()}</span>
            </div>
            <div 
              className="border-t pt-2 flex justify-between"
              style={{ borderColor: '#F0F0F0' }}
            >
              <span className="text-base font-bold" style={{ color: '#003F7F' }}>Total</span>
              <span className="text-base font-bold" style={{ color: '#FF1493' }}>KES {orderTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div 
        className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3"
        style={{ boxShadow: '0 -1px 3px rgba(0,0,0,0.1)' }}
      >
        <button 
          onClick={handleContinueToPayment}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ backgroundColor: '#FF1493' }}
        >
          Continue to Payment • KES {orderTotal.toLocaleString()}
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
