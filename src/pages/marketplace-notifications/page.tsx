
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MarketplaceNotificationsPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      image: 'https://readdy.ai/api/search-image?query=icon%2C%203D%20cartoon%2C%20vitamin%20D3%20supplement%20bottle%20with%20yellow%20capsules%2C%20the%20icon%20should%20take%20up%2070%25%20of%20the%20frame%2C%20vibrant%20colors%20with%20soft%20gradients%2C%20minimalist%20design%2C%20smooth%20rounded%20shapes%2C%20subtle%20shading%2C%20no%20outlines%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20playful%20and%20friendly%20aesthetic%2C%20isometric%20perspective%2C%20high%20detail%20quality%2C%20clean%20and%20modern%20look%2C%20single%20object%20focus&width=200&height=200&seq=notif1&orientation=squarish',
      message: 'Your order #12345 has been confirmed and will be shipped soon.',
      time: '1 hour ago',
    },
    {
      id: 2,
      image: 'https://static.readdy.ai/image/2f62eccadaad86b7f794eba0b7e682ec/ecd535fcbd7cf09ce4169ff34fb2fd95.jpeg',
      message: 'Your wheelchair listing has been viewed 5 times today.',
      time: '3 hours ago',
    },
    {
      id: 3,
      image: 'https://readdy.ai/api/search-image?query=digital%20medical%20thermometer%20on%20clean%20white%20background%2C%20product%20photography%2C%20medical%20device%2C%20centered%20composition&width=200&height=200&seq=notif3&orientation=squarish',
      message: 'Digital Thermometer is now 20% off at HealthPlus Pharmacy.',
      time: '5 hours ago',
    },
    {
      id: 4,
      image: 'https://readdy.ai/api/search-image?query=organic%20honey%20jars%20on%20clean%20white%20background%2C%20product%20photography%2C%20natural%20food%2C%20centered%20composition&width=200&height=200&seq=notif4&orientation=squarish',
      message: 'Organic Honey is now available again in Nakuru.',
      time: '1 day ago',
    },
    {
      id: 5,
      image: 'https://readdy.ai/api/search-image?query=compression%20socks%20medical%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif5&orientation=squarish',
      message: 'Sarah M. is interested in your Blood Pressure Monitor listing.',
      time: '2 days ago',
    },
    {
      id: 6,
      image: 'https://readdy.ai/api/search-image?query=essential%20oils%20bottles%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif6&orientation=squarish',
      message: 'Price drop alert: Essential Oil Set now KES 2,800 (was KES 3,200).',
      time: '3 days ago',
    },
    {
      id: 7,
      image: 'https://readdy.ai/api/search-image?query=yoga%20mat%20rolled%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif7&orientation=squarish',
      message: 'Your saved item "Yoga Mat Premium" is back in stock!',
      time: '4 days ago',
    },
    {
      id: 8,
      image: 'https://readdy.ai/api/search-image?query=first%20aid%20kit%20box%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif8&orientation=squarish',
      message: 'John K. sent you a message about your Heating Pad listing.',
      time: '5 days ago',
    },
    {
      id: 9,
      image: 'https://readdy.ai/api/search-image?query=multivitamin%20bottle%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif9&orientation=squarish',
      message: 'Your order #12340 has been delivered. Please confirm receipt.',
      time: '1 week ago',
    },
    {
      id: 10,
      image: 'https://readdy.ai/api/search-image?query=pulse%20oximeter%20device%20on%20clean%20white%20background%2C%20product%20photography&width=200&height=200&seq=notif10&orientation=squarish',
      message: 'New vendor "Wellness Hub" is now available in your area!',
      time: '1 week ago',
    },
  ]);

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-3 flex items-center justify-between border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform">
          <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
        </button>
        <h1 className="text-lg font-bold" style={{ color: '#003F7F' }}>Store Notifications</h1>
        <div className="w-8"></div>
      </div>

      {/* Notifications List */}
      <div className="pt-14 px-4">
        <div className="space-y-2">
          {notifications.map((notif) => (
            <div key={notif.id} className="flex gap-3 p-3 rounded-xl" style={{ backgroundColor: '#FFF0F8' }}>
              <img alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" src={notif.image} />
              <div className="flex-1 min-w-0">
                <p className="text-sm mb-1" style={{ color: '#1F2937' }}>{notif.message}</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>{notif.time}</p>
              </div>
              <button 
                onClick={() => handleDelete(notif.id)}
                className="w-6 h-6 flex items-center justify-center flex-shrink-0 cursor-pointer active:scale-95 transition-transform"
              >
                <i className="ri-close-line text-lg" style={{ color: '#9CA3AF' }}></i>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-5 h-14">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-home-5-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>
          </button>
          <button
            onClick={() => navigate('/community')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-group-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>
          </button>
          <button
            onClick={() => navigate('/create-post')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-add-circle-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>
          </button>
          <button
            onClick={() => navigate('/messages')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-message-3-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-user-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceNotificationsPage;
