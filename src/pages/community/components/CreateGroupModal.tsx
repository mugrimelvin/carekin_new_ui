import { useState } from 'react';

interface CreateGroupModalProps {
  onClose: () => void;
}

const CreateGroupModal = ({ onClose }: CreateGroupModalProps) => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [consentTerms, setConsentTerms] = useState(false);
  const [acceptModerator, setAcceptModerator] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    category: '',
    purpose: '',
    rules: '',
    welcomeMessage: '',
    location: '',
    hasLocation: false,
  });
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const groupTypes = ['Public', 'Private', 'Secret'];
  const groupCategories = ['Chronic & Life-Limiting', 'Mental Health', 'Caregivers', 'Wellness', 'Survivors'];

  const handleSubmit = () => {
    console.log('Creating group:', formData);
    onClose();
  };

  if (showWelcome) {
    return (
      <>
        <div 
          className="fixed inset-0 bg-black/50 z-50"
          onClick={onClose}
        ></div>
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
            <div className="flex justify-center mb-4">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FFF0F8' }}
              >
                <i className="ri-heart-line text-3xl" style={{ color: '#FF1493' }}></i>
              </div>
            </div>
            <h2 className="text-lg font-bold text-center mb-3" style={{ color: '#003F7F' }}>
              Create a Support Group
            </h2>
            <p className="text-sm text-center leading-relaxed mb-6" style={{ color: '#666666' }}>
              Welcome! Thank you for taking the initiative to create and moderate a support group on CareKin. Your leadership will help many in our community.
            </p>
            
            <div className="space-y-3 mb-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentTerms}
                  onChange={(e) => setConsentTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 cursor-pointer"
                  style={{ accentColor: '#FF1493' }}
                />
                <span className="text-xs flex-1" style={{ color: '#666666' }}>
                  I consent to <span style={{ color: '#FF1493' }}>Group T&Cs</span>
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptModerator}
                  onChange={(e) => setAcceptModerator(e.target.checked)}
                  className="mt-0.5 w-4 h-4 cursor-pointer"
                  style={{ accentColor: '#FF1493' }}
                />
                <span className="text-xs flex-1" style={{ color: '#666666' }}>
                  I accept my <span style={{ color: '#FF1493' }}>Moderator Role and Responsibilities</span>
                </span>
              </label>
            </div>

            <button
              onClick={() => setShowWelcome(false)}
              disabled={!consentTerms || !acceptModerator}
              className="w-full py-3 px-6 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: consentTerms && acceptModerator ? '#FF1493' : '#E0E0E0',
                color: '#FFFFFF',
              }}
            >
              Continue
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        {/* Header */}
        <div 
          className="fixed top-0 left-0 right-0 bg-white z-10 px-4 py-3 flex items-center justify-between"
          style={{ borderBottom: '1px solid #E0E0E0' }}
        >
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-all"
          >
            <i className="ri-close-line text-xl" style={{ color: '#1F2937' }}></i>
          </button>
          <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>Create Group</h1>
          <div className="w-8"></div>
        </div>

        <div className="pt-16 pb-24 px-4">
          {/* Image Upload */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Banner
            </label>
            <div 
              className="w-full h-40 rounded-2xl flex items-center justify-center cursor-pointer active:scale-98 transition-all"
              style={{ backgroundColor: '#F9F9F9', border: '2px dashed #E0E0E0' }}
            >
              <div className="text-center">
                <i className="ri-image-add-line text-3xl mb-2" style={{ color: '#9CA3AF' }}></i>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Upload banner image</p>
              </div>
            </div>
          </div>

          {/* Group Name */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter group name"
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
              style={{ border: '1px solid #E0E0E0' }}
            />
          </div>

          {/* Group Type */}
          <div className="mb-4 relative">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Type
            </label>
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="w-full px-4 py-3 rounded-xl text-sm text-left flex items-center justify-between cursor-pointer active:scale-98 transition-all"
              style={{ border: '1px solid #E0E0E0' }}
            >
              <span style={{ color: formData.type ? '#1F2937' : '#9CA3AF' }}>
                {formData.type || 'Select group type'}
              </span>
              <i className={`ri-arrow-${showTypeDropdown ? 'up' : 'down'}-s-line`} style={{ color: '#9CA3AF' }}></i>
            </button>
            {showTypeDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10"
                  onClick={() => setShowTypeDropdown(false)}
                ></div>
                <div 
                  className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl overflow-hidden z-20"
                  style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                >
                  {groupTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        setFormData({ ...formData, type });
                        setShowTypeDropdown(false);
                      }}
                      className="w-full px-4 py-3 text-sm text-left cursor-pointer active:scale-98 transition-all"
                      style={{ 
                        backgroundColor: formData.type === type ? '#F9F9F9' : '#FFFFFF',
                        color: '#1F2937',
                        borderBottom: '1px solid #F0F0F0',
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Group Category */}
          <div className="mb-4 relative">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Category
            </label>
            <button
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
              className="w-full px-4 py-3 rounded-xl text-sm text-left flex items-center justify-between cursor-pointer active:scale-98 transition-all"
              style={{ border: '1px solid #E0E0E0' }}
            >
              <span style={{ color: formData.category ? '#1F2937' : '#9CA3AF' }}>
                {formData.category || 'Select group category'}
              </span>
              <i className={`ri-arrow-${showCategoryDropdown ? 'up' : 'down'}-s-line`} style={{ color: '#9CA3AF' }}></i>
            </button>
            {showCategoryDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-10"
                  onClick={() => setShowCategoryDropdown(false)}
                ></div>
                <div 
                  className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl overflow-hidden z-20"
                  style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                >
                  {groupCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setFormData({ ...formData, category });
                        setShowCategoryDropdown(false);
                      }}
                      className="w-full px-4 py-3 text-sm text-left cursor-pointer active:scale-98 transition-all"
                      style={{ 
                        backgroundColor: formData.category === category ? '#F9F9F9' : '#FFFFFF',
                        color: '#1F2937',
                        borderBottom: '1px solid #F0F0F0',
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Purpose */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Purpose
            </label>
            <textarea
              value={formData.purpose}
              onChange={(e) => {
                if (e.target.value.length <= 200) {
                  setFormData({ ...formData, purpose: e.target.value });
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  const lineHeight = 20;
                  const maxHeight = lineHeight * 6;
                  target.style.height = Math.min(target.scrollHeight, maxHeight) + 'px';
                }
              }}
              placeholder="Describe the purpose of this group..."
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none resize-none overflow-hidden"
              style={{ border: '1px solid #E0E0E0', minHeight: '100px', lineHeight: '20px' }}
            />
            <p className="text-xs text-right mt-1" style={{ color: '#9CA3AF' }}>
              {formData.purpose.length}/200
            </p>
          </div>

          {/* Rules */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Group Rules
            </label>
            <textarea
              value={formData.rules}
              onChange={(e) => {
                setFormData({ ...formData, rules: e.target.value });
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                const lineHeight = 20;
                const maxHeight = lineHeight * 6;
                target.style.height = Math.min(target.scrollHeight, maxHeight) + 'px';
              }}
              placeholder="Enter group rules (one per line)"
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none resize-none overflow-hidden"
              style={{ border: '1px solid #E0E0E0', minHeight: '100px', lineHeight: '20px' }}
            />
          </div>

          {/* Welcome Message */}
          <div className="mb-4">
            <label className="text-xs font-semibold mb-2 block" style={{ color: '#003F7F' }}>
              Welcome Message
            </label>
            <textarea
              value={formData.welcomeMessage}
              onChange={(e) => {
                if (e.target.value.length <= 300) {
                  setFormData({ ...formData, welcomeMessage: e.target.value });
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  const lineHeight = 20;
                  const maxHeight = lineHeight * 6;
                  target.style.height = Math.min(target.scrollHeight, maxHeight) + 'px';
                }
              }}
              placeholder="Message shown to new members..."
              className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none resize-none overflow-hidden"
              style={{ border: '1px solid #E0E0E0', minHeight: '80px', lineHeight: '20px' }}
            />
            <p className="text-xs text-right mt-1" style={{ color: '#9CA3AF' }}>
              {formData.welcomeMessage.length}/300
            </p>
          </div>

          {/* Location Toggle */}
          <div className="mb-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-semibold" style={{ color: '#003F7F' }}>
                Add Location
              </span>
              <div
                onClick={() => setFormData({ ...formData, hasLocation: !formData.hasLocation })}
                className="w-12 h-6 rounded-full relative cursor-pointer transition-all"
                style={{ backgroundColor: formData.hasLocation ? '#FF1493' : '#E0E0E0' }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                  style={{ left: formData.hasLocation ? '26px' : '2px' }}
                ></div>
              </div>
            </label>
          </div>

          {formData.hasLocation && (
            <div className="mb-4">
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Enter location for in-person meetings"
                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
                style={{ border: '1px solid #E0E0E0' }}
              />
            </div>
          )}
        </div>

        {/* Fixed Bottom Button */}
        <div 
          className="fixed bottom-0 left-0 right-0 bg-white p-4"
          style={{ borderTop: '1px solid #E0E0E0' }}
        >
          <button
            onClick={handleSubmit}
            disabled={!formData.name || !formData.type || !formData.category || !formData.purpose}
            className="w-full py-3 px-6 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ 
              backgroundColor: formData.name && formData.type && formData.category && formData.purpose ? '#003F7F' : '#E0E0E0',
              color: '#FFFFFF',
            }}
          >
            Create Group
          </button>
        </div>
      </div>
    </>
  );
};

export default CreateGroupModal;
