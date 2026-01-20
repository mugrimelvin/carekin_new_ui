
import { useState, useRef, useEffect } from 'react';

interface EventRegistrationModalProps {
  eventTitle?: string;
  organizerName?: string;
  event?: {
    name: string;
    image: string;
    caption: string;
  };
  onClose: () => void;
}

const EventRegistrationModal = ({ eventTitle, organizerName, event, onClose }: EventRegistrationModalProps) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    additionalInfo: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Support both prop formats
  const displayName = eventTitle || event?.name || 'this event';
  const displayImage = event?.image;
  const displayCaption = event?.caption;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [formData.additionalInfo]);

  const handleSubmit = () => {
    if (formData.fullName && formData.email && formData.phone) {
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2500);
    }
  };

  const isFormValid = formData.fullName.trim() && formData.email.trim() && formData.phone.trim();

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
            <i className="ri-check-line text-3xl" style={{ color: '#22C55E' }}></i>
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#1F2937' }}>Registration Successful!</h3>
          <p className="text-sm mb-4" style={{ color: '#666666' }}>
            You've successfully registered for {displayName}. You'll receive a confirmation email shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
      <div className="bg-white rounded-t-3xl w-full max-w-lg max-h-[90vh] flex flex-col">
        {/* Header */}
        <div
          className="bg-white px-6 py-4 flex items-center justify-between rounded-t-3xl"
          style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
        >
          <h2 className="text-lg font-bold" style={{ color: '#003F7F' }}>Event Registration</h2>
          <button onClick={onClose} className="cursor-pointer active:scale-95 transition-transform">
            <i className="ri-close-line text-2xl" style={{ color: '#003F7F' }}></i>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-white px-6 py-4 no-scrollbar">
          {/* Event Image */}
          {displayImage && (
            <div className="mb-4">
              <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>Event Details</p>
              <div className="rounded-2xl overflow-hidden">
                <img
                  alt="Event"
                  className="w-full h-48 object-cover object-top"
                  src={displayImage}
                />
              </div>
              {displayCaption && (
                <p className="text-xs mt-2 leading-relaxed" style={{ color: '#9CA3AF' }}>
                  {displayCaption}
                </p>
              )}
            </div>
          )}

          {/* Event Info */}
          <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl" style={{ backgroundColor: '#F9FAFB' }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FF1493' }}>
              <i className="ri-calendar-event-line text-xl text-white"></i>
            </div>
            <div>
              <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{displayName}</h3>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>
                {organizerName ? `Organized by ${organizerName}` : 'Community Event'}
              </p>
            </div>
          </div>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Full Name</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
              style={{ borderColor: '#E0E0E0' }}
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your.email@example.com"
              className="w-full px-4 py-3 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
              style={{ borderColor: '#E0E0E0' }}
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+254 700 000 000"
              className="w-full px-4 py-3 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors"
              style={{ borderColor: '#E0E0E0' }}
            />
          </div>

          {/* Additional Info */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Additional Information (Optional)</label>
            <textarea
              ref={textareaRef}
              value={formData.additionalInfo}
              onChange={(e) => {
                if (e.target.value.length <= 200) {
                  setFormData({ ...formData, additionalInfo: e.target.value });
                }
              }}
              placeholder="Any special requirements or questions..."
              className="w-full px-4 py-3 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none overflow-hidden"
              style={{ 
                borderColor: '#E0E0E0',
                minHeight: '80px',
                lineHeight: '20px'
              }}
              rows={1}
            />
            <div className="flex justify-end mt-1 px-1">
              <span className="text-xs" style={{ color: '#9CA3AF' }}>{formData.additionalInfo.length}/200</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white px-6 py-4 border-t" style={{ borderColor: '#F3F4F6' }}>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className="w-full py-3 px-4 rounded-full font-semibold text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95"
            style={{
              backgroundColor: isFormValid ? '#FF1493' : '#E0E0E0',
              color: isFormValid ? '#FFFFFF' : '#9CA3AF',
              boxShadow: isFormValid ? '0 4px 12px rgba(255,20,147,0.3)' : 'none'
            }}
          >
            Register for Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventRegistrationModal;
