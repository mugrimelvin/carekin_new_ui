import { useNavigate, useLocation } from 'react-router-dom';

interface TopHeaderProps {
  onSearchClick?: () => void;
}

const TopHeader = ({ onSearchClick }: TopHeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div 
      className="fixed top-0 left-0 right-0 bg-white z-50 px-4 flex items-center justify-between"
      style={{ 
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        height: '44px'
      }}
    >
      {/* Logo */}
      <h1 className="text-xl font-bold" style={{ fontFamily: 'Pacifico, cursive' }}>
        <span style={{ color: '#003F7F' }}>Care</span>
        <span style={{ color: '#FF1493' }}>Kin</span>
      </h1>

      {/* Icons */}
      <div className="flex items-center" style={{ gap: '4px' }}>
        <button
          onClick={onSearchClick}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-search-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <button
          onClick={() => navigate('/notifications')}
          className="w-9 h-9 flex items-center justify-center relative cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-notification-3-line text-lg" style={{ color: '#003F7F' }}></i>
          <div 
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ backgroundColor: '#FF1493' }}
          ></div>
        </button>
        <button
          onClick={() => navigate('/marketplace')}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          style={{ marginRight: '-4px' }}
        >
          <i className="ri-store-2-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
      </div>
    </div>
  );
};

export default TopHeader;
