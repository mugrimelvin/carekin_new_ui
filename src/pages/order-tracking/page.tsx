import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const OrderTrackingPage = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [activeTab, setActiveTab] = useState<'timeline' | 'items'>('timeline');

  // Mock order data
  const order = {
    id: orderId || 'CK12345',
    status: 'shipped',
    date: '2024-01-15',
    total: 3200,
    items: [
      {
        id: 1,
        name: 'Vitamin D3 Supplements',
        variant: '30 capsules',
        price: 1500,
        quantity: 2,
        image: 'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20supplement%2C%20centered%20composition&width=200&height=200&seq=vitd1c&orientation=squarish'
      },
      {
        id: 2,
        name: 'Compression Socks',
        variant: 'Medium',
        price: 900,
        quantity: 1,
        image: 'https://readdy.ai/api/search-image?query=medical%20compression%20socks%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20garment%2C%20centered%20composition&width=200&height=200&seq=socks1c&orientation=squarish'
      }
    ],
    deliveryAddress: 'Westlands, Nairobi',
    estimatedDelivery: '2024-01-18',
    trackingNumber: 'TRK123456789'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#22C55E';
      case 'in-progress': return '#F59E0B';
      default: return '#9CA3AF';
    }
  };

  const timeline = [
    {
      title: 'Order Placed',
      description: 'Your order has been received',
      time: 'Jan 15, 10:30 AM',
      status: 'completed',
      icon: 'ri-check-line'
    },
    {
      title: 'Payment Confirmed',
      description: 'Payment received successfully',
      time: 'Jan 15, 10:31 AM',
      status: 'completed',
      icon: 'ri-check-line'
    },
    {
      title: 'Processing',
      description: 'Vendor is preparing your order',
      time: 'Jan 15, 11:00 AM',
      status: 'completed',
      icon: 'ri-check-line'
    },
    {
      title: 'Shipped',
      description: 'Order is on the way',
      time: 'Jan 16, 9:00 AM',
      status: 'in-progress',
      icon: 'ri-truck-line'
    },
    {
      title: 'Out for Delivery',
      description: 'Order will be delivered today',
      time: 'Pending',
      status: 'pending',
      icon: 'ri-map-pin-line'
    },
    {
      title: 'Delivered',
      description: 'Order delivered successfully',
      time: 'Pending',
      status: 'pending',
      icon: 'ri-home-smile-line'
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-6">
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
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Track Order</h1>
        <div className="w-9"></div>
      </div>

      {/* Content */}
      <div className="pt-14 px-4">
        {/* Order Info Card */}
        <div 
          className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl p-4 mb-4 text-white"
          style={{ boxShadow: '0 4px 12px rgba(255,20,147,0.3)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs opacity-90 mb-1">Order ID</p>
              <p className="text-base font-bold">{order.id}</p>
            </div>
            <div 
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
            >
              {order.status === 'shipped' ? 'In Transit' : order.status}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs opacity-90 mb-1">Estimated Delivery</p>
              <p className="text-sm font-semibold">
                {new Date(order.estimatedDelivery).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
            <div>
              <p className="text-xs opacity-90 mb-1">Total Amount</p>
              <p className="text-sm font-semibold">KES {order.total.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div 
          className="flex rounded-full p-1 mb-4"
          style={{ backgroundColor: '#F5F5F5' }}
        >
          <button
            onClick={() => setActiveTab('timeline')}
            className="flex-1 py-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'timeline' ? '#003F7F' : 'transparent',
              color: activeTab === 'timeline' ? '#FFFFFF' : '#666666'
            }}
          >
            Timeline
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className="flex-1 py-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'items' ? '#003F7F' : 'transparent',
              color: activeTab === 'items' ? '#FFFFFF' : '#666666'
            }}
          >
            Items ({order.items.length})
          </button>
        </div>

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            {/* Tracking Number */}
            <div 
              className="bg-blue-50 rounded-xl p-3 flex items-center justify-between"
              style={{ border: '1px solid #DBEAFE' }}
            >
              <div>
                <p className="text-xs mb-1" style={{ color: '#666666' }}>Tracking Number</p>
                <p className="text-sm font-semibold" style={{ color: '#003F7F' }}>{order.trackingNumber}</p>
              </div>
              <button 
                onClick={() => navigator.clipboard.writeText(order.trackingNumber)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ backgroundColor: '#3B82F6', color: '#FFFFFF' }}
              >
                Copy
              </button>
            </div>

            {/* Timeline */}
            <div 
              className="bg-white rounded-xl p-4"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ 
                          backgroundColor: item.status === 'completed' ? '#DCFCE7' : 
                                         item.status === 'in-progress' ? '#FEF3C7' : '#F5F5F5'
                        }}
                      >
                        <i 
                          className={`${item.icon} text-base`}
                          style={{ color: getStatusColor(item.status) }}
                        ></i>
                      </div>
                      {index < timeline.length - 1 && (
                        <div 
                          className="w-0.5 h-12"
                          style={{ 
                            backgroundColor: item.status === 'completed' ? '#22C55E' : '#E0E0E0'
                          }}
                        ></div>
                      )}
                    </div>
                    <div className="flex-1 pt-2">
                      <p className="text-sm font-semibold mb-0.5" style={{ color: '#1F2937' }}>{item.title}</p>
                      <p className="text-xs mb-1" style={{ color: '#666666' }}>{item.description}</p>
                      <p className="text-xs" style={{ color: getStatusColor(item.status) }}>{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div 
              className="bg-white rounded-xl p-4"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Delivery Address</h3>
              <div className="flex items-start gap-3">
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#FEE2E2' }}
                >
                  <i className="ri-map-pin-line text-base" style={{ color: '#EF4444' }}></i>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: '#1F2937' }}>{order.deliveryAddress}</p>
                  <p className="text-xs" style={{ color: '#666666' }}>Kenya</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Items Tab */}
        {activeTab === 'items' && (
          <div className="space-y-3">
            {order.items.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-xl p-3 flex gap-3"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold mb-0.5 line-clamp-2" style={{ color: '#1F2937' }}>{item.name}</h3>
                  <p className="text-xs mb-2" style={{ color: '#9CA3AF' }}>{item.variant}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold" style={{ color: '#FF1493' }}>KES {item.price.toLocaleString()}</p>
                    <p className="text-xs" style={{ color: '#666666' }}>Qty: {item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Order Summary */}
            <div 
              className="bg-white rounded-xl p-4"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
            >
              <h3 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Subtotal</span>
                  <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES {(order.total - 200).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: '#666666' }}>Delivery</span>
                  <span className="text-sm font-semibold" style={{ color: '#1F2937' }}>KES 200</span>
                </div>
                <div 
                  className="border-t pt-2 flex justify-between"
                  style={{ borderColor: '#F0F0F0' }}
                >
                  <span className="text-base font-bold" style={{ color: '#003F7F' }}>Total</span>
                  <span className="text-base font-bold" style={{ color: '#FF1493' }}>KES {order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <button 
            onClick={() => navigate('/messages')}
            className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex items-center justify-center gap-2"
            style={{ 
              backgroundColor: '#FFFFFF',
              color: '#003F7F',
              border: '2px solid #003F7F'
            }}
          >
            <i className="ri-customer-service-line text-base"></i>
            Contact Seller
          </button>
          <button 
            onClick={() => navigate('/marketplace/orders')}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            style={{ backgroundColor: '#FF1493' }}
          >
            View All Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
