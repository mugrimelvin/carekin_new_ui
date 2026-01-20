import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Track if user has viewed all activities in each section
  const [communityHasNew, setCommunityHasNew] = useState(true);
  const [messagesHasNew, setMessagesHasNew] = useState(true);
  const [profileHasNew, setProfileHasNew] = useState(true);

  // Clear dots when user visits the respective pages and views all content
  useEffect(() => {
    // Check if user is on community page
    if (location.pathname === '/community') {
      // Simulate checking if all tabs have been viewed
      // In real app, this would check localStorage or state management
      const timer = setTimeout(() => {
        setCommunityHasNew(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
    
    // Check if user is on messages page
    if (location.pathname === '/messages' || location.pathname === '/chat') {
      const timer = setTimeout(() => {
        setMessagesHasNew(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
    
    // Check if user is on profile page
    if (location.pathname === '/profile') {
      const timer = setTimeout(() => {
        setProfileHasNew(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  const navItems = [
    { path: '/', icon: 'ri-home', label: 'Home', showDot: false },
    { path: '/community', icon: 'ri-group', label: 'Community', showDot: communityHasNew },
    { path: '/create-post', icon: 'ri-add', label: 'Post', isSpecial: true },
    { path: '/messages', icon: 'ri-message', label: 'Messages', showDot: messagesHasNew },
    { path: '/profile', icon: 'ri-user', label: 'Profile', showDot: profileHasNew },
  ];

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-white z-40 h-16 grid grid-cols-5"
      style={{ borderTop: '1px solid #E0E0E0' }}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        
        // Special handling for Create Post button
        if (item.isSpecial) {
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center cursor-pointer"
            >
              <div 
                className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FF1493' }}
              >
                <i className="ri-add-line text-3xl text-white"></i>
              </div>
            </button>
          );
        }
        
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer relative"
          >
            <div 
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-all relative ${
                isActive ? '' : ''
              }`}
              style={{ backgroundColor: isActive ? '#FFF0F8' : 'transparent' }}
            >
              <i 
                className={`${item.icon}${isActive ? '-fill' : '-line'} text-2xl`}
                style={{ color: isActive ? '#003F7F' : '#9CA3AF' }}
              ></i>
              {item.showDot && (
                <div 
                  className="absolute top-0 right-0 w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#FF1493' }}
                ></div>
              )}
            </div>
            <span 
              className={`text-2xs ${isActive ? 'font-medium' : ''}`}
              style={{ color: isActive ? '#003F7F' : '#9CA3AF' }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNavigation;
