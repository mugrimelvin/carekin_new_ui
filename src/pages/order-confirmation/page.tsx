import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const OrderConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, orderData, paymentMethod } = location.state || {};
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <div className="w-9"></div>
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Order Confirmed</h1>
        <button 
          onClick={() => navigate('/marketplace')}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-close-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
      </div>

      {/* Content */}
      <div className="pt-14 px-4 pb-6">
        {/* Success Animation */}
        <div className="flex flex-col items-center justify-center py-8">
          <div 
            className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center relative"
            style={{ backgroundColor: '#DCFCE7' }}
          >
            <i className="ri-check-line text-4xl" style={{ color: '#22C55E' }}></i>
            {showConfetti && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-ping absolute w-20 h-20 rounded-full" style={{ backgroundColor: '#22C55E', opacity: 0.3 }}></div>
              </div>
            )}
          </div>
          <h2 className="text-xl font-bold mb-2" style={{ color: '#003F7F' }}>Order Placed Successfully!</h2>
          <p className="text-sm text-center mb-1" style={{ color: '#666666' }}>Thank you for your order</p>
          <p className="text-xs text-center" style={{ color: '#9CA3AF' }}>We'll send you updates via notifications</p>
        </div>

        {/* Order ID Card */}
        <div 
          className="bg-white rounded-xl p-4 mb-4"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold" style={{ color: '#666666' }}>ORDER ID</span>
            <button 
              onClick={() => navigator.clipboard.writeText(orderId)}
              className="text-xs cursor-pointer active:scale-95 transition-transform"
              style={{ color: '#3B82F6' }}
            >
              Copy
            </button>
          </div>
          <p className="text-lg font-bold tracking-wider" style={{ color: '#003F7F' }}>{orderId}</p>
        </div>

        {/* Delivery Timeline */}
        <div 
          className="bg-white rounded-xl p-4 mb-4"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          <h3 className="text-sm font-bold mb-4" style={{ color: '#003F7F' }}>Delivery Timeline</h3>
          
          <div className="space-y-4">
            {/* Order Placed */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#22C55E' }}
                >
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div className="w-0.5 h-12" style={{ backgroundColor: '#E0E0E0' }}></div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Order Placed</p>
                <p className="text-xs" style={{ color: '#22C55E' }}>Completed</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Just now</p>
              </div>
            </div>

            {/* Processing */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FEF3C7' }}
                >
                  <i className="ri-time-line text-sm" style={{ color: '#F59E0B' }}></i>
                </div>
                <div className="w-0.5 h-12" style={{ backgroundColor: '#E0E0E0' }}></div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Processing</p>
                <p className="text-xs" style={{ color: '#F59E0B' }}>In Progress</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Est. 1-2 hours</p>
              </div>
            </div>

            {/* Shipped */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#F5F5F5' }}
                >
                  <i className="ri-truck-line text-sm" style={{ color: '#9CA3AF' }}></i>
                </div>
                <div className="w-0.5 h-12" style={{ backgroundColor: '#E0E0E0' }}></div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Shipped</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Pending</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Est. tomorrow</p>
              </div>
            </div>

            {/* Delivered */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#F5F5F5' }}
                >
                  <i className="ri-home-smile-line text-sm" style={{ color: '#9CA3AF' }}></i>
                </div>
              </div>
              <div className="flex-1 pt-1">
                <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>Delivered</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Pending</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>
                  Est. {estimatedDelivery.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div 
          className="bg-white rounded-xl p-4 mb-4"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
        >
          <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Payment Information</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: paymentMethod === 'mpesa' ? '#F0FDF4' : '#EFF6FF' }}
              >
                <i 
                  className={`${paymentMethod === 'mpesa' ? 'ri-smartphone-line' : 'ri-bank-card-line'} text-lg`}
                  style={{ color: paymentMethod === 'mpesa' ? '#22C55E' : '#3B82F6' }}
                ></i>
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>
                  {paymentMethod === 'mpesa' ? 'M-Pesa' : paymentMethod === 'card' ? 'Card Payment' : 'Bank Transfer'}
                </p>
                <p className="text-xs" style={{ color: '#22C55E' }}>Payment Successful</p>
              </div>
            </div>
            <i className="ri-check-circle-fill text-xl" style={{ color: '#22C55E' }}></i>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button 
            onClick={() => navigate('/marketplace/orders')}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ backgroundColor: '#FF1493' }}
          >
            Track Order
          </button>
          <button 
            onClick={() => navigate('/marketplace')}
            className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ 
              backgroundColor: '#FFFFFF',
              color: '#003F7F',
              border: '2px solid #003F7F'
            }}
          >
            Continue Shopping
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-6 text-center">
          <p className="text-xs mb-2" style={{ color: '#666666' }}>Need help with your order?</p>
          <button 
            onClick={() => navigate('/messages')}
            className="text-sm font-semibold cursor-pointer active:scale-95 transition-transform"
            style={{ color: '#3B82F6' }}
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
