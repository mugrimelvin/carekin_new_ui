import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const navigate = useNavigate();
  
  // Load cart from localStorage or use default items
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      return JSON.parse(savedCart);
    }
    return [
      {
        id: 1,
        name: 'Vitamin D3 Supplements',
        variant: '30 capsules',
        price: 1500,
        quantity: 2,
        image: 'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20supplement%2C%20centered%20composition&width=200&height=200&seq=vitd1c&orientation=squarish',
        vendor: 'HealthPlus Pharmacy'
      },
      {
        id: 2,
        name: 'Compression Socks',
        variant: 'Medium',
        price: 900,
        quantity: 1,
        image: 'https://readdy.ai/api/search-image?query=medical%20compression%20socks%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20garment%2C%20centered%20composition&width=200&height=200&seq=socks1c&orientation=squarish',
        vendor: 'MediCare Supplies'
      }
    ];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 200;
  const total = subtotal + deliveryFee;

  const handleProceedToCheckout = () => {
    // Save cart data to localStorage before navigating
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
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
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Shopping Cart</h1>
        <div className="w-9"></div>
      </div>

      {/* Cart Items */}
      <div className="pt-14 px-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
              style={{ backgroundColor: '#F0E6FF' }}
            >
              <i className="ri-shopping-bag-line text-2xl" style={{ color: '#003F7F' }}></i>
            </div>
            <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>Your cart is empty</p>
            <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>Add items to get started</p>
            <button 
              onClick={() => navigate('/marketplace')}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#FF1493' }}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-white rounded-xl p-3 flex gap-3"
                  style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold mb-0.5 line-clamp-2" style={{ color: '#1F2937' }}>{item.name}</h3>
                    <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>{item.variant}</p>
                    <p className="text-sm font-bold mb-2" style={{ color: '#FF1493' }}>KES {item.price.toLocaleString()}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                          style={{ backgroundColor: '#F5F5F5' }}
                        >
                          <i className="ri-subtract-line text-sm" style={{ color: '#003F7F' }}></i>
                        </button>
                        <span className="text-sm font-semibold w-6 text-center" style={{ color: '#1F2937' }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                          style={{ backgroundColor: '#F5F5F5' }}
                        >
                          <i className="ri-add-line text-sm" style={{ color: '#003F7F' }}></i>
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="w-7 h-7 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      >
                        <i className="ri-delete-bin-line text-base" style={{ color: '#EF4444' }}></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Subtotal */}
            <div 
              className="bg-white rounded-xl p-4 mb-4"
              style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm" style={{ color: '#666666' }}>Subtotal</span>
                <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm" style={{ color: '#666666' }}>Delivery</span>
                <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {deliveryFee.toLocaleString()}</span>
              </div>
              <div 
                className="border-t pt-2 mt-2 flex justify-between items-center"
                style={{ borderColor: '#F0F0F0' }}
              >
                <span className="text-base font-bold" style={{ color: '#003F7F' }}>Total</span>
                <span className="text-base font-bold" style={{ color: '#FF1493' }}>KES {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Continue Shopping Link */}
            <button 
              onClick={() => navigate('/marketplace')}
              className="text-sm underline cursor-pointer mb-4 whitespace-nowrap"
              style={{ color: '#3B82F6' }}
            >
              Continue Shopping
            </button>
          </>
        )}
      </div>

      {/* Sticky Checkout Button */}
      {cartItems.length > 0 && (
        <div 
          className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3"
          style={{ boxShadow: '0 -1px 3px rgba(0,0,0,0.1)' }}
        >
          <button 
            onClick={handleProceedToCheckout}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ backgroundColor: '#FF1493' }}
          >
            Proceed to Checkout • KES {total.toLocaleString()}
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
