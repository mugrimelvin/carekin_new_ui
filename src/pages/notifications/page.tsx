import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../../components/feature/BottomNavigation';
import KinProfileModal from '../messages/components/KinProfileModal';
import { useRealtimeSubscriptions } from '../../hooks/useRealtimeSubscriptions';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

const NotificationsPage = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'kin_request',
      bgColor: '#FFF0F8',
      user: 'Michelle',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=notif6&orientation=squarish',
      message: 'sent you a Kin request',
      quote: '"I saw your post about anxiety and I can relate. Would love to connect and support each other."',
      time: '2 days ago',
      actions: true,
    },
    {
      id: 2,
      type: 'kin_accepted',
      bgColor: '#FFF0F8',
      user: 'Nancy',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=notif7&orientation=squarish',
      message: 'accepted your Kin request',
      time: '3 days ago',
    },
    {
      id: 3,
      type: 'group_invite',
      bgColor: '#F0E6FF',
      icon: 'ri-group-3-line',
      iconBg: '#003F7F',
      message: 'George invited you to join "Breast Cancer Warriors"',
      time: '4 days ago',
      actions: true,
    },
    {
      id: 4,
      type: 'event_reminder',
      bgColor: '#FFF9E6',
      icon: 'ri-calendar-event-line',
      iconBg: '#FFD700',
      message: 'Reminder: "Cancer Survivors Yoga Workshop" starts tomorrow at 10:00 AM',
      time: '1 day ago',
    },
    {
      id: 5,
      type: 'event_soon',
      bgColor: '#FFF9E6',
      icon: 'ri-calendar-event-line',
      iconBg: '#FFD700',
      message: 'Event starting soon: "Mental Health Support Group" in 2 hours',
      time: '2 hours ago',
    },
    {
      id: 6,
      type: 'like',
      bgColor: '#E8F5E9',
      user: 'Adrian',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20man%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=notif9&orientation=squarish',
      message: 'liked your post',
      time: '5 days ago',
    },
    {
      id: 7,
      type: 'comment',
      bgColor: '#E8F5E9',
      user: 'Grace',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=notif10&orientation=squarish',
      message: 'commented on your post',
      preview: '"Stay strong! You got this 💪"',
      time: '1 week ago',
    },
    {
      id: 8,
      type: 'message',
      bgColor: '#E6F7FF',
      user: 'Sarah',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=notif1&orientation=squarish',
      message: 'sent you a message',
      preview: 'Hi! Is the blood pressure monitor still available?',
      time: '2 min ago',
    },
    {
      id: 9,
      type: 'marketplace',
      bgColor: '#FFF4E6',
      icon: 'ri-shopping-bag-line',
      iconBg: '#FF8C00',
      message: 'Your listing "Wheelchair - Barely Used" has 3 new views',
      time: '3 hours ago',
    },
    {
      id: 10,
      type: 'marketplace',
      bgColor: '#FFF4E6',
      productImage: 'https://readdy.ai/api/search-image?query=digital%20blood%20pressure%20monitor%20on%20clean%20white%20background%2C%20medical%20device%2C%20product%20photography&width=100&height=100&seq=bpmon1&orientation=squarish',
      message: 'Price drop alert: Blood Pressure Monitor now KES 800',
      time: '1 day ago',
    },
  ]);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showCustomConfirm, setShowCustomConfirm] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    getUser();
  }, []);

  // Setup realtime subscriptions
  useRealtimeSubscriptions(userId, {
    onNewNotification: (notification) => {
      console.log('New notification received:', notification);
      
      // Map notification type to UI format
      const newNotif = {
        id: Date.now(),
        type: notification.type,
        bgColor: getNotificationBgColor(notification.type),
        message: notification.message,
        time: 'Just now',
        actions: notification.type === 'kin_request' || notification.type === 'group_invite'
      };
      
      // Add to top of notifications list
      setNotifications(prev => [newNotif, ...prev]);
      
      // Show browser notification if supported
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(notification.title, {
          body: notification.message,
          icon: '/icon.png'
        });
      }
    }
  });

  const getNotificationBgColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'kin_request': '#FFF0F8',
      'kin_accepted': '#FFF0F8',
      'group_invite': '#F0E6FF',
      'event_reminder': '#FFF9E6',
      'event_soon': '#FFF9E6',
      'like': '#E8F5E9',
      'comment': '#E8F5E9',
      'message': '#E6F7FF',
      'marketplace': '#FFF4E6',
      'appointment': '#E0F2FE',
      'tracker': '#FEF3C7'
    };
    return colors[type] || '#F3F4F6';
  };

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleAccept = (id: number) => {
    const notif = notifications.find(n => n.id === id);
    if (notif?.type === 'kin_request') {
      setConfirmMessage(`${notif.user} added to your Kins!`);
      setShowCustomConfirm(true);
    }
    handleDelete(id);
  };

  const handleViewProfile = (user: string, avatar: string) => {
    const notif = notifications.find(n => n.user === user);
    setSelectedUser({
      name: user,
      avatar: avatar,
      bio: 'Living with chronic illness and finding strength in community. Passionate about mental health awareness and supporting others on their journey.',
      location: 'Nairobi, Kenya',
      healthJourney: {
        yearDiagnosed: '2020',
        currentStatus: 'In treatment'
      },
      hobbies: ['Reading', 'Yoga', 'Cooking', 'Gardening'],
      mutualKins: 12,
      groups: 3
    });
    setShowProfileModal(true);
  };

  const handleNotificationClick = (notification: Notification) => {
    switch (notification.type) {
      case 'appointment':
        navigate('/appointments');
        break;
      case 'message':
        navigate('/messages');
        break;
      case 'kin_request':
        navigate('/kin-management');
        break;
      case 'community':
        navigate('/community');
        break;
      case 'marketplace':
        navigate('/marketplace-orders');
        break;
      case 'tracker':
        navigate('/mytracker');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
      >
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="cursor-pointer active:scale-95 transition-transform">
            <i className="ri-arrow-left-line text-2xl" style={{ color: '#003F7F' }}></i>
          </button>
          <h1 className="text-base font-semibold" style={{ color: '#003F7F' }}>Notifications</h1>
        </div>
      </div>

      {/* Notifications List */}
      <div className="pt-14 px-4">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: '#F5F5F5' }}
            >
              <i className="ri-notification-line text-4xl" style={{ color: '#9CA3AF' }}></i>
            </div>
            <p className="text-base font-semibold" style={{ color: '#1F2937' }}>No notifications yet</p>
            <p className="text-sm mt-1" style={{ color: '#9CA3AF' }}>We'll notify you when something arrives</p>
          </div>
        ) : (
          <div className="space-y-2">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="w-full flex items-start gap-3 p-4 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: notif.bgColor }}
                onClick={() => handleNotificationClick(notif)}
              >
                <div className="flex items-start gap-3 flex-1">
                  {/* Avatar or Icon */}
                  {notif.avatar ? (
                    <img
                      alt={notif.user}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      src={notif.avatar}
                    />
                  ) : notif.productImage ? (
                    <img
                      alt="Product"
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      src={notif.productImage}
                    />
                  ) : (
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: notif.iconBg }}
                    >
                      <i className={`${notif.icon} text-lg text-white`}></i>
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm" style={{ color: '#1F2937' }}>
                      {notif.user && <span className="font-semibold">{notif.user} </span>}
                      {notif.message}
                    </p>

                    {/* Quote */}
                    {notif.quote && (
                      <div 
                        className="mt-2 p-2 rounded-lg"
                        style={{ 
                          backgroundColor: 'rgba(255,255,255,0.6)',
                          borderLeft: '3px solid #FF1493'
                        }}
                      >
                        <p className="text-xs italic" style={{ color: '#6B7280' }}>{notif.quote}</p>
                      </div>
                    )}

                    {/* Preview */}
                    {notif.preview && (
                      <p className="text-xs mt-1" style={{ color: '#6B7280' }}>"{notif.preview}"</p>
                    )}

                    {/* Time and View Profile */}
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs" style={{ color: '#9CA3AF' }}>{notif.time}</p>
                      {notif.type === 'kin_request' && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleViewProfile(notif.user!, notif.avatar!);
                          }}
                          className="text-xs font-semibold cursor-pointer active:scale-95 transition-transform" 
                          style={{ color: '#FF1493' }}
                        >
                          View profile
                        </button>
                      )}
                    </div>

                    {/* Action Buttons */}
                    {notif.actions && (
                      <div className="flex gap-2 mt-2">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAccept(notif.id);
                          }}
                          className="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                          style={{ backgroundColor: '#FF1493', color: '#FFFFFF' }}
                        >
                          Accept
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(notif.id);
                          }}
                          className="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                          style={{ 
                            backgroundColor: 'transparent',
                            border: '1px solid #E5E7EB',
                            color: '#6B7280'
                          }}
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Delete Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(notif.id);
                    }}
                    className="w-6 h-6 flex items-center justify-center flex-shrink-0 cursor-pointer active:scale-95 transition-transform"
                  >
                    <i className="ri-close-line text-lg" style={{ color: '#9CA3AF' }}></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Profile Modal - Using KinProfileModal */}
      {showProfileModal && selectedUser && (
        <KinProfileModal
          kin={selectedUser}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {/* Custom Confirmation Modal */}
      {showCustomConfirm && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowCustomConfirm(false)}
          ></div>
          <div 
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl z-50 p-6 max-w-sm w-full mx-4"
          >
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: '#D1FAE5' }}
            >
              <i className="ri-check-line text-3xl" style={{ color: '#22C55E' }}></i>
            </div>
            <p className="text-base font-semibold text-center mb-6" style={{ color: '#1F2937' }}>
              {confirmMessage}
            </p>
            <button 
              onClick={() => setShowCustomConfirm(false)}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#003F7F' }}
            >
              OK
            </button>
          </div>
        </>
      )}

      <BottomNavigation />
    </div>
  );
};

export default NotificationsPage;
