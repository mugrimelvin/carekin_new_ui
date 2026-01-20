import { useState } from 'react';
import ModeratorProfileModal from './ModeratorProfileModal';
import EventRegistrationModal from '../../home/components/EventRegistrationModal';
import CustomAlert from '../../../components/base/CustomAlert';
import CustomConfirm from '../../../components/base/CustomConfirm';

interface EventDetailModalProps {
  event: any;
  onClose: () => void;
}

const EventDetailModal = ({ event, onClose }: EventDetailModalProps) => {
  const [isAttending, setIsAttending] = useState(event.isAttending);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [showCreatorProfile, setShowCreatorProfile] = useState(false);
  const [showEventRegistration, setShowEventRegistration] = useState(false);
  const [showShareKinsModal, setShowShareKinsModal] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState(false);

  const handleToggleAttending = () => {
    if (event.requiresRegistration && !isAttending) {
      setShowEventRegistration(true);
    } else {
      setIsAttending(!isAttending);
    }
  };

  const handleJoinMeeting = () => {
    if (event.meetingLink && isAttending) {
      window.open(event.meetingLink, '_blank');
    }
  };

  const handleShare = (method: string) => {
    if (method === 'kins') {
      setShowShareOptions(false);
      setShowShareKinsModal(true);
    } else if (method === 'copy') {
      navigator.clipboard.writeText(`https://carekin.app/event/${event.id || 'event'}`);
      setShowShareOptions(false);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } else if (method === 'external') {
      if (navigator.share) {
        navigator.share({
          title: event.title,
          text: event.description,
          url: `https://carekin.app/event/${event.id || 'event'}`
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

  const handleRegisterNow = () => {
    setShowEventRegistration(true);
  };

  const handleWithdraw = () => {
    setShowWithdrawConfirm(true);
  };

  const confirmWithdraw = () => {
    setIsAttending(false);
    setShowWithdrawConfirm(false);
  };

  const handleContactCreator = () => {
    setShowAlert(true);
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
        className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 overflow-hidden"
        style={{ maxHeight: '70vh' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 cursor-pointer active:scale-95 transition-all"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <i className="ri-close-line text-white text-lg"></i>
        </button>

        <div className="overflow-y-auto" style={{ maxHeight: '70vh' }}>
          {/* Banner */}
          <div className="relative h-48">
            <img alt={event.title} className="w-full h-full object-cover object-top" src={event.image} />
          </div>

          <div className="p-4">
            {/* Organizer Card */}
            <div 
              className="flex items-center gap-3 mb-4 p-3 rounded-xl cursor-pointer active:scale-98 transition-all" 
              style={{ backgroundColor: '#F9F9F9' }}
              onClick={() => setShowCreatorProfile(true)}
            >
              <img
                src={`https://readdy.ai/api/search-image?query=professional%20portrait%20african%20person%20friendly%20warm%20expression&width=200&height=200&seq=creator${event.id}&orientation=squarish`}
                alt={event.organizer}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Created by</p>
                <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>{event.organizer}</p>
              </div>
              <i className="ri-arrow-right-s-line text-lg" style={{ color: '#9CA3AF' }}></i>
            </div>

            {/* Event Title */}
            <h2 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>{event.title}</h2>

            {/* Event Details - Horizontal Layout */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2">
                <i className="ri-calendar-line text-base" style={{ color: '#003F7F' }}></i>
                <div>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Date</p>
                  <p className="text-xs font-medium" style={{ color: '#1F2937' }}>{event.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-time-line text-base" style={{ color: '#003F7F' }}></i>
                <div>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Time</p>
                  <p className="text-xs font-medium" style={{ color: '#1F2937' }}>{event.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-group-line text-base" style={{ color: '#003F7F' }}></i>
                <div>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Attendees</p>
                  <p className="text-xs font-medium" style={{ color: '#1F2937' }}>{event.attending}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <i className={event.isVirtual ? 'ri-vidicon-fill text-base' : 'ri-map-pin-line text-base'} style={{ color: '#003F7F' }}></i>
                <div className="flex-1 min-w-0">
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>Location</p>
                  <p className="text-xs font-medium truncate" style={{ color: '#1F2937' }}>{event.location}</p>
                </div>
              </div>
            </div>

            {/* Virtual Meeting Link */}
            {event.isVirtual && isAttending && (
              <div className="mb-4 p-2.5 rounded-xl flex items-center gap-2" style={{ backgroundColor: '#E0F2FE' }}>
                {event.platform === 'Zoom' ? (
                  <i className="ri-vidicon-fill text-base" style={{ color: '#2D8CFF' }}></i>
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                <span className="text-xs font-semibold" style={{ color: '#003F7F' }}>{event.platform === 'Zoom' ? 'Zoom' : 'Google Meet'}</span>
                <button
                  onClick={handleJoinMeeting}
                  className="text-xs font-medium cursor-pointer active:scale-95 transition-all underline ml-auto"
                  style={{ color: '#003F7F' }}
                >
                  Click to join
                </button>
              </div>
            )}

            {/* Description */}
            <div className="mb-6">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>ABOUT THIS EVENT</p>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{event.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-2">
              {/* Register Now Button - Only show if registration required and not attending */}
              {event.requiresRegistration && !isAttending && (
                <button
                  onClick={handleRegisterNow}
                  className="px-6 py-2 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ backgroundColor: '#FF1493' }}
                >
                  Register Now
                </button>
              )}

              {/* Withdraw Button - Only show if user is attending */}
              {isAttending && (
                <button
                  onClick={handleWithdraw}
                  className="px-6 py-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                  style={{ backgroundColor: '#F97316', color: '#FFFFFF' }}
                >
                  Withdraw
                </button>
              )}

              {/* Message Icon */}
              <button
                onClick={handleContactCreator}
                className="w-10 h-10 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#F3F4F6' }}
              >
                <i className="ri-message-3-line text-lg" style={{ color: '#003F7F' }}></i>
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
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Event</h3>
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

      {/* Withdraw Confirmation */}
      {showWithdrawConfirm && (
        <CustomConfirm
          title="Withdraw from Event?"
          message={`Are you sure you want to withdraw from ${event.title}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          onConfirm={confirmWithdraw}
          onCancel={() => setShowWithdrawConfirm(false)}
          type="warning"
        />
      )}

      {/* Creator Profile Modal */}
      {showCreatorProfile && (
        <ModeratorProfileModal
          moderator={{
            name: event.organizer,
            avatar: `https://readdy.ai/api/search-image?query=professional%20portrait%20african%20person%20friendly%20warm%20expression&width=200&height=200&seq=creator${event.id}&orientation=squarish`,
            location: 'Nairobi, Kenya',
            mutualKins: 8,
            groupsCount: 3,
            about: 'Community organizer passionate about health and wellness. Dedicated to creating supportive spaces for healing and growth.',
            hobbies: ['Community Service', 'Fitness', 'Public Speaking', 'Photography']
          }}
          onClose={() => setShowCreatorProfile(false)}
        />
      )}

      {/* Event Registration Modal */}
      {showEventRegistration && (
        <EventRegistrationModal
          eventTitle={event.title}
          organizerName={event.organizer}
          onClose={() => setShowEventRegistration(false)}
        />
      )}

      {showAlert && (
        <CustomAlert
          type="info"
          title="Opening Chat"
          message="Opening chat with event creator..."
          onClose={() => setShowAlert(false)}
        />
      )}
    </>
  );
};

export default EventDetailModal;