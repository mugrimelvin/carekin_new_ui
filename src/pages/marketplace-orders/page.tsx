import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MarketplaceOrdersPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const activeOrders = [
    {
      id: 'CK12345',
      status: 'shipped',
      date: '2024-01-15',
      total: 3200,
      items: 3,
      vendor: 'HealthPlus Pharmacy',
      estimatedDelivery: '2024-01-18',
      image: 'https://readdy.ai/api/search-image?query=vitamin%20D3%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20supplement%2C%20centered%20composition&width=200&height=200&seq=vitd1c&orientation=squarish'
    },
    {
      id: 'CK12344',
      status: 'processing',
      date: '2024-01-14',
      total: 4500,
      items: 2,
      vendor: 'MediCare Supplies',
      estimatedDelivery: '2024-01-17',
      image: 'https://readdy.ai/api/search-image?query=medical%20compression%20socks%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20garment%2C%20centered%20composition&width=200&height=200&seq=socks1c&orientation=squarish'
    }
  ];

  const completedOrders = [
    {
      id: 'CK12343',
      status: 'delivered',
      date: '2024-01-10',
      total: 2800,
      items: 2,
      vendor: 'Wellness Hub',
      deliveredDate: '2024-01-13',
      image: 'https://readdy.ai/api/search-image?query=omega%203%20fish%20oil%20supplement%20bottle%20on%20clean%20white%20background%2C%20product%20photography%2C%20health%20supplement%2C%20centered%20composition&width=200&height=200&seq=omega1&orientation=squarish'
    },
    {
      id: 'CK12342',
      status: 'delivered',
      date: '2024-01-05',
      total: 1500,
      items: 1,
      vendor: 'HealthPlus Pharmacy',
      deliveredDate: '2024-01-08',
      image: 'https://readdy.ai/api/search-image?query=digital%20thermometer%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography%2C%20centered%20composition&width=200&height=200&seq=therm1&orientation=squarish'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return '#22C55E';
      case 'shipped': return '#3B82F6';
      case 'processing': return '#F59E0B';
      default: return '#9CA3AF';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return 'Delivered';
      case 'shipped': return 'In Transit';
      case 'processing': return 'Processing';
      default: return status;
    }
  };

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
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>My Orders</h1>
        <div className="w-9"></div>
      </div>

      {/* Tabs */}
      <div 
        className="fixed left-0 right-0 bg-white z-30 px-4 py-2.5"
        style={{ 
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          top: '44px'
        }}
      >
        <div 
          className="flex rounded-full p-1"
          style={{ backgroundColor: '#F5F5F5' }}
        >
          <button
            onClick={() => setActiveTab('active')}
            className="flex-1 py-1.5 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'active' ? '#003F7F' : 'transparent',
              color: activeTab === 'active' ? '#FFFFFF' : '#666666'
            }}
          >
            Active ({activeOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className="flex-1 py-1.5 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
            style={{
              backgroundColor: activeTab === 'completed' ? '#003F7F' : 'transparent',
              color: activeTab === 'completed' ? '#FFFFFF' : '#666666'
            }}
          >
            Completed ({completedOrders.length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="pt-24 px-4">
        {activeTab === 'active' ? (
          <div className="space-y-3">
            {activeOrders.map((order) => (
              <div 
                key={order.id}
                onClick={() => navigate(`/order-tracking/${order.id}`)}
                className="bg-white rounded-xl p-4 cursor-pointer active:scale-95 transition-transform"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <div className="flex gap-3 mb-3">
                  <img 
                    src={order.image} 
                    alt="Order"
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: '#9CA3AF' }}>Order {order.id}</p>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{order.vendor}</p>
                      </div>
                      <div 
                        className="px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
                        style={{ 
                          backgroundColor: `${getStatusColor(order.status)}20`,
                          color: getStatusColor(order.status)
                        }}
                      >
                        {getStatusText(order.status)}
                      </div>
                    </div>
                    <p className="text-xs" style={{ color: '#666666' }}>{order.items} items</p>
                  </div>
                </div>
                
                <div 
                  className="border-t pt-3 flex items-center justify-between"
                  style={{ borderColor: '#F0F0F0' }}
                >
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: '#666666' }}>Estimated Delivery</p>
                    <p className="text-sm font-semibold" style={{ color: '#003F7F' }}>
                      {new Date(order.estimatedDelivery).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs mb-0.5" style={{ color: '#666666' }}>Total</p>
                    <p className="text-sm font-bold" style={{ color: '#FF1493' }}>KES {order.total.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {completedOrders.map((order) => (
              <div 
                key={order.id}
                onClick={() => navigate(`/order-tracking/${order.id}`)}
                className="bg-white rounded-xl p-4 cursor-pointer active:scale-95 transition-transform"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <div className="flex gap-3 mb-3">
                  <img 
                    src={order.image} 
                    alt="Order"
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: '#9CA3AF' }}>Order {order.id}</p>
                        <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{order.vendor}</p>
                      </div>
                      <div 
                        className="px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
                        style={{ 
                          backgroundColor: '#DCFCE7',
                          color: '#22C55E'
                        }}
                      >
                        <i className="ri-check-line text-xs"></i>
                        Delivered
                      </div>
                    </div>
                    <p className="text-xs" style={{ color: '#666666' }}>{order.items} items</p>
                  </div>
                </div>
                
                <div 
                  className="border-t pt-3 flex items-center justify-between"
                  style={{ borderColor: '#F0F0F0' }}
                >
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: '#666666' }}>Delivered on</p>
                    <p className="text-sm font-semibold" style={{ color: '#003F7F' }}>
                      {new Date(order.deliveredDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs mb-0.5" style={{ color: '#666666' }}>Total</p>
                    <p className="text-sm font-bold" style={{ color: '#FF1493' }}>KES {order.total.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketplaceOrdersPage;
