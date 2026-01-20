import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModeratorProfileModal from './ModeratorProfileModal';

interface GroupDetailsModalProps {
  group: {
    id?: string;
    name: string;
    avatar: string;
    groupDetails?: {
      members: number;
      description: string;
    };
    moderator?: {
      name: string;
      avatar: string;
    };
  };
  onClose: () => void;
}

const GroupDetailsModal = ({ group, onClose }: GroupDetailsModalProps) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [showModeratorProfile, setShowModeratorProfile] = useState(false);

  const handleShare = (method: string) => {
    console.log('Sharing via:', method);
    setShowShareOptions(false);
  };

  const handleMessageCreator = () => {
    onClose();
    navigate('/chat', {
      state: {
        conversation: {
          id: 'mod_chat',
          name: group.moderator?.name || 'Moderator',
          avatar: group.moderator?.avatar,
          isGroup: false,
          isHCP: false
        },
        startNewConversation: true
      }
    });
  };

  const handleLeaveGroup = () => {
    console.log('Leaving group:', group.id);
    // Add leave group logic here
  };

  // Mock data for rules and engagement
  const groupRules = [
    'Share your journey authentically',
    'Respect different treatment choices',
    'Celebrate small victories'
  ];

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div 
        className="fixed left-0 right-0 bg-white rounded-t-3xl z-50 overflow-hidden transition-all"
        style={{ 
          bottom: 0,
          maxHeight: '70vh',
        }}
      >
        {/* Pull Handle */}
        <div className="flex justify-center py-2 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            <i 
              className={`ri-arrow-${isExpanded ? 'down' : 'up'}-s-line text-lg`}
              style={{ color: '#9CA3AF' }}
            ></i>
          </div>
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: 'calc(70vh - 60px)' }}>
          {/* Banner */}
          <div className="relative h-44">
            <img 
              alt={group.name} 
              className="w-full h-full object-cover object-top" 
              src="https://readdy.ai/api/search-image?query=breast%20cancer%20awareness%20pink%20ribbon%20sunset%20warm%20supportive%20community%20background&width=800&height=300&seq=group-cover&orientation=landscape" 
            />
          </div>

          <div className="p-4">
            {/* Group Info */}
            <div className="mb-4">
              <h2 className="text-lg font-bold mb-2" style={{ color: '#003F7F' }}>{group.name}</h2>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1 text-xs" style={{ color: '#666666' }}>
                  <i className="ri-group-line"></i>
                  <span>{group.groupDetails?.members || 247} members</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <i 
                    className="ri-bar-chart-fill text-sm"
                    style={{ color: '#22C55E' }}
                  ></i>
                  <span style={{ color: '#666666' }}>High engagement</span>
                </div>
              </div>
              <p className="text-sm mb-3" style={{ color: '#666666' }}>
                {group.groupDetails?.description || 'A safe space for breast cancer patients and survivors to share experiences, support each other, and celebrate victories together.'}
              </p>
            </div>

            {/* Moderator */}
            <div 
              className="mb-4 p-3 rounded-xl cursor-pointer active:scale-98 transition-all" 
              style={{ backgroundColor: '#F9F9F9' }}
              onClick={() => setShowModeratorProfile(true)}
            >
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>MODERATOR</p>
              <div className="flex items-center gap-3">
                <img 
                  alt={group.moderator?.name || 'Moderator'}
                  className="w-10 h-10 rounded-full object-cover object-top"
                  src={group.moderator?.avatar || 'https://readdy.ai/api/search-image?query=professional%20healthcare%20moderator%20portrait%20friendly%20approachable%20person%20smiling%20warmly&width=100&height=100&seq=mod-avatar&orientation=squarish'}
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{group.moderator?.name || 'Nancy Wilson'}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Group creator</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMessageCreator();
                  }}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                  style={{ backgroundColor: '#003F7F', color: '#FFFFFF' }}
                >
                  Message
                </button>
              </div>
            </div>

            {/* Rules */}
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>GROUP RULES</p>
              <div className="space-y-2">
                {groupRules.map((rule: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div 
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: '#FF1493' }}
                    ></div>
                    <p className="text-xs flex-1" style={{ color: '#666666' }}>{rule}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Member Preview */}
            <div className="mb-6">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>MEMBERS</p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={`https://readdy.ai/api/search-image?query=african%20woman%20portrait%20smiling%20friendly&width=100&height=100&seq=m${i}&orientation=squarish`}
                    alt="Member"
                    className="w-10 h-10 rounded-full object-cover object-top"
                  />
                ))}
                <span className="text-xs ml-2" style={{ color: '#666666' }}>+{(group.groupDetails?.members || 247) - 5} more</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-2">
              {/* Leave Button */}
              <button
                onClick={handleLeaveGroup}
                className="px-6 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                style={{ backgroundColor: '#F97316', color: '#FFFFFF' }}
              >
                Leave Group
              </button>

              {/* Share Icon */}
              <button
                onClick={() => setShowShareOptions(true)}
                className="w-10 h-10 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#F3F4F6' }}
              >
                <i className="ri-share-line text-lg" style={{ color: '#003F7F' }}></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Share Options Modal */}
      {showShareOptions && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowShareOptions(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[60] p-4"
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Group</h3>
            <div className="space-y-2">
              <button
                onClick={() => handleShare('kins')}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#FFF0F8' }}
                >
                  <i className="ri-user-heart-line text-lg" style={{ color: '#FF1493' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share with Kins</span>
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#E0F2FE' }}
                >
                  <i className="ri-file-copy-line text-lg" style={{ color: '#003F7F' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Copy Link</span>
              </button>
              <button
                onClick={() => handleShare('external')}
                className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                style={{ backgroundColor: '#F9F9F9' }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#F3F4F6' }}
                >
                  <i className="ri-share-forward-line text-lg" style={{ color: '#666666' }}></i>
                </div>
                <span className="text-sm font-medium" style={{ color: '#1F2937' }}>Share Outside App</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* Moderator Profile Modal */}
      {showModeratorProfile && (
        <ModeratorProfileModal
          moderator={{
            name: group.moderator?.name || 'Nancy Wilson',
            avatar: group.moderator?.avatar || 'https://readdy.ai/api/search-image?query=professional%20healthcare%20moderator%20portrait%20friendly%20approachable%20person%20smiling%20warmly&width=100&height=100&seq=mod-avatar&orientation=squarish',
            location: 'Nairobi, Kenya',
            mutualKins: 12,
            groupsCount: 5,
            about: 'Passionate about supporting people living with diabetes. Healthcare professional with 10+ years of experience in community health.',
            hobbies: ['Reading', 'Yoga', 'Cooking', 'Gardening']
          }}
          onClose={() => setShowModeratorProfile(false)}
        />
      )}
    </>
  );
};

export default GroupDetailsModal;
