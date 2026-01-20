import { memo } from 'react';

interface KinProfileModalProps {
  kin: {
    name: string;
    avatar: string;
    bio: string;
    location: string;
    healthJourney: {
      yearDiagnosed: string;
      currentStatus: string;
    };
    hobbies: string[];
    mutualKins: number;
    groups: number;
  };
  onClose: () => void;
}

const KinProfileModal = memo(({ kin, onClose }: KinProfileModalProps) => {
  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[60]"
        onClick={onClose}
      ></div>
      <div 
        className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[60] overflow-hidden"
      >
        {/* Pull Handle */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 cursor-pointer active:scale-95 transition-all"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <i className="ri-close-line text-white text-lg"></i>
        </button>

        <div className="overflow-y-auto" style={{ maxHeight: '70vh' }}>
          <div className="p-4">
            {/* Header with Profile - Horizontal Layout */}
            <div className="flex items-start gap-3 mb-4 pb-3 border-b" style={{ borderColor: '#F0F0F0' }}>
              {/* Profile Photo */}
              <img
                src={kin.avatar}
                alt={kin.name}
                className="w-14 h-14 rounded-full object-cover object-top flex-shrink-0"
              />
              
              {/* Info */}
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-bold mb-1" style={{ color: '#003F7F' }}>{kin.name}</h2>
                <div className="flex items-center gap-1 text-xs mb-1" style={{ color: '#9CA3AF' }}>
                  <i className="ri-map-pin-line text-xs"></i>
                  <span>{kin.location}</span>
                </div>
                <div className="flex items-center gap-3 text-xs" style={{ color: '#666666' }}>
                  <span><span className="font-semibold" style={{ color: '#003F7F' }}>{kin.mutualKins}</span> Mutual Kins</span>
                  <span><span className="font-semibold" style={{ color: '#003F7F' }}>{kin.groups}</span> Groups</span>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>ABOUT</p>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{kin.bio}</p>
            </div>

            {/* Hobbies */}
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>HOBBIES & INTERESTS</p>
              <div className="flex flex-wrap gap-2">
                {kin.hobbies.map((hobby, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: '#F3F4F6', color: '#666666' }}
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
});

KinProfileModal.displayName = 'KinProfileModal';

export default KinProfileModal;
