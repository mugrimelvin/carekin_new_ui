import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModeratorProfileModal from './ModeratorProfileModal';
import CustomConfirm from '../../../components/base/CustomConfirm';

interface GroupDetailModalProps {
  group: any;
  onClose: () => void;
}

const GroupDetailModal = ({ group, onClose }: GroupDetailModalProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [showModeratorProfile, setShowModeratorProfile] = useState(false);
  const [isJoined, setIsJoined] = useState(group.joined);
  const [isPending, setIsPending] = useState(group.pending);
  const [showShareKinsModal, setShowShareKinsModal] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const navigate = useNavigate();

  const handleJoinGroup = () => {
    console.log('Joining group:', group.id);
    if (group.isPrivate) {
      setIsPending(true);
    } else {
      setIsJoined(true);
    }
  };

  const handleWithdrawRequest = () => {
    setShowWithdrawConfirm(true);
  };

  const confirmWithdraw = () => {
    console.log('Withdrawing request:', group.id);
    setIsPending(false);
    setShowWithdrawConfirm(false);
  };

  const handleLeaveGroup = () => {
    setShowLeaveConfirm(true);
  };

  const confirmLeave = () => {
    console.log('Leaving group:', group.id);
    setIsJoined(false);
    setShowLeaveConfirm(false);
  };

  const handleShare = (method: string) => {
    if (method === 'kins') {
      setShowShareOptions(false);
      setShowShareKinsModal(true);
    } else if (method === 'copy') {
      navigator.clipboard.writeText(`https://carekin.app/group/${group.id || 'group'}`);
      setShowShareOptions(false);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } else if (method === 'external') {
      if (navigator.share) {
        navigator.share({
          title: group.name,
          text: group.description,
          url: `https://carekin.app/group/${group.id || 'group'}`
        }).catch(() => {});
      }
      setShowShareOptions(false);
    }
  };

  const handleShareWithKin = (kinName: string) => {
    console.log('Sharing with:', kinName);
    setShowShareKinsModal(false);
    setShowCopySuccess(true);
    setTimeout(() => setShowCopySuccess(false), 2000);
  };

  const handleMessageGroup = () => {
    onClose();
    navigate('/chat', {
      state: {
        conversation: {
          id: group.id || 'group_chat',
          name: group.name,
          avatar: group.avatar,
          isGroup: true,
          groupDetails: group.groupDetails
        },
        startNewConversation: false
      }
    });
  };

  const handleMessageModerator = () => {
    console.log('Message moderator');
    window.REACT_APP_NAVIGATE('/chat', { state: { openModeratorChat: group.moderator.name } });
  };

  // Mock kins data
  const mockKins = [
    { id: 1, name: 'Sarah Johnson', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20smiling%20portrait%20professional%20friendly&width=200&height=200&seq=kin1&orientation=squarish' },
    { id: 2, name: 'Michael Chen', avatar: 'https://readdy.ai/api/search-image?query=asian%20man%20smiling%20portrait%20professional%20friendly&width=200&height=200&seq=kin2&orientation=squarish' },
    { id: 3, name: 'Emily Rodriguez', avatar: 'https://readdy.ai/api/search-image?query=latina%20woman%20smiling%20portrait%20professional%20friendly&width=200&height=200&seq=kin3&orientation=squarish' },
    { id: 4, name: 'David Omondi', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20smiling%20portrait%20professional%20friendly&width=200&height=200&seq=kin4&orientation=squarish' },
    { id: 5, name: 'Priya Patel', avatar: 'https://readdy.ai/api/search-image?query=indian%20woman%20smiling%20portrait%20professional%20friendly&width=200&height=200&seq=kin5&orientation=squarish' },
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
            <img alt={group.name} className="w-full h-full object-cover object-top" src={group.banner} />
            {group.isPrivate && (
              <div 
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
              >
                <i className="ri-lock-fill text-white text-sm"></i>
              </div>
            )}
          </div>

          <div className="p-4">
            {/* Group Info */}
            <div className="mb-4">
              <h2 className="text-lg font-bold mb-2" style={{ color: '#003F7F' }}>{group.name}</h2>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-1 text-xs" style={{ color: '#666666' }}>
                  <i className="ri-group-line"></i>
                  <span>{group.members} members</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <i 
                    className="ri-bar-chart-fill text-sm"
                    style={{ 
                      color: group.engagement === 'High' ? '#22C55E' : group.engagement === 'Medium' ? '#F97316' : '#EF4444' 
                    }}
                  ></i>
                  <span style={{ color: '#666666' }}>{group.engagement} engagement</span>
                </div>
              </div>
              <p className="text-sm mb-3" style={{ color: '#666666' }}>{group.description}</p>
            </div>

            {/* Moderator */}
            <div 
              className="mb-4 p-3 rounded-xl" 
              style={{ backgroundColor: '#F9F9F9' }}
            >
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>MODERATOR</p>
              <div className="flex items-center gap-3">
                <div 
                  className="flex items-center gap-3 flex-1 cursor-pointer active:scale-98 transition-all"
                  onClick={() => setShowModeratorProfile(true)}
                >
                  <img 
                    alt={group.moderator.name}
                    className="w-10 h-10 rounded-full object-cover"
                    src={group.moderator.avatar}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{group.moderator.name}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>Group creator</p>
                  </div>
                </div>
                <button
                  onClick={handleMessageModerator}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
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
                {group.rules.map((rule: string, idx: number) => (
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
                  <div 
                    key={i}
                    className="w-10 h-10 rounded-full"
                    style={{ backgroundColor: '#E0E0E0' }}
                  ></div>
                ))}
                <span className="text-xs ml-2" style={{ color: '#666666' }}>+{group.members - 5} more</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-2">
              {/* Join/Withdraw/Leave Button */}
              {!isJoined && !isPending && (
                <button
                  onClick={handleJoinGroup}
                  className="px-6 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                  style={{ backgroundColor: '#FF1493', color: '#FFFFFF' }}
                >
                  Join Group
                </button>
              )}
              {isPending && (
                <button
                  onClick={handleWithdrawRequest}
                  className="px-6 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                  style={{ backgroundColor: '#F97316', color: '#FFFFFF' }}
                >
                  Withdraw
                </button>
              )}
              {isJoined && (
                <button
                  onClick={handleLeaveGroup}
                  className="px-6 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                  style={{ backgroundColor: '#F97316', color: '#FFFFFF' }}
                >
                  Leave Group
                </button>
              )}

              {/* Message Icon */}
              <button
                onClick={handleMessageGroup}
                className="w-10 h-10 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#003F7F' }}
              >
                <i className="ri-message-3-line text-lg text-white"></i>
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

      {/* Share with Kins Modal */}
      {showShareKinsModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[70]"
            onClick={() => setShowShareKinsModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-[70] p-4"
            style={{ maxHeight: '70vh' }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share with Kins</h3>
            <div className="overflow-y-auto space-y-2" style={{ maxHeight: 'calc(70vh - 80px)' }}>
              {mockKins.map((kin) => (
                <button
                  key={kin.id}
                  onClick={() => handleShareWithKin(kin.name)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer active:scale-98 transition-all"
                  style={{ backgroundColor: '#F9F9F9' }}
                >
                  <img 
                    src={kin.avatar}
                    alt={kin.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium" style={{ color: '#1F2937' }}>{kin.name}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Copy Success Toast */}
      {showCopySuccess && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full z-[80] flex items-center gap-2"
          style={{ backgroundColor: '#22C55E' }}
        >
          <i className="ri-check-line text-white text-lg"></i>
          <span className="text-sm font-medium text-white">Shared successfully!</span>
        </div>
      )}

      {/* Moderator Profile Modal */}
      {showModeratorProfile && (
        <ModeratorProfileModal
          moderator={{
            ...group.moderator,
            location: 'Nairobi, Kenya',
            mutualKins: 12,
            groupsCount: 5,
            about: 'Passionate about supporting people living with diabetes. Healthcare professional with 10+ years of experience in community health.',
            hobbies: ['Reading', 'Yoga', 'Cooking', 'Gardening']
          }}
          onClose={() => setShowModeratorProfile(false)}
        />
      )}

      {/* Withdraw Confirmation */}
      {showWithdrawConfirm && (
        <CustomConfirm
          title="Withdraw Request?"
          message={`Are you sure you want to withdraw your request to join ${group.name}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          onConfirm={confirmWithdraw}
          onCancel={() => setShowWithdrawConfirm(false)}
          type="warning"
        />
      )}

      {/* Leave Group Confirmation */}
      {showLeaveConfirm && (
        <CustomConfirm
          title="Leave Group?"
          message={`Are you sure you want to leave ${group.name}? You'll need to request to join again if you change your mind.`}
          confirmText="Leave"
          cancelText="Cancel"
          onConfirm={confirmLeave}
          onCancel={() => setShowLeaveConfirm(false)}
          type="warning"
        />
      )}
    </>
  );
};

export default GroupDetailModal;