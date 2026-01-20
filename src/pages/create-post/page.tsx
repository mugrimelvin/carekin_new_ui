import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../../components/feature/BottomNavigation';
import TopHeader from '../../components/feature/TopHeader';
import SearchModal from '../home/components/SearchModal';

const CreatePostPage = () => {
  const navigate = useNavigate();
  const [showGuidelines, setShowGuidelines] = useState(() => {
    return localStorage.getItem('hideGuidelines') !== 'true';
  });
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [visibility, setVisibility] = useState('Everyone');
  const [showVisibilityDropdown, setShowVisibilityDropdown] = useState(false);
  const [allowRepost, setAllowRepost] = useState(true);
  const [postContent, setPostContent] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const visibilityOptions = [
    'Everyone',
    'Kins Only',
    'Group Members Only',
    'Kins and Group Members'
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowVisibilityDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUnderstand = () => {
    if (dontShowAgain) {
      localStorage.setItem('hideGuidelines', 'true');
    }
    setShowGuidelines(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach((file) => {
        if (uploadedImages.length + newImages.length < 3) {
          const reader = new FileReader();
          reader.onloadend = () => {
            newImages.push(reader.result as string);
            if (newImages.length === files.length || uploadedImages.length + newImages.length === 3) {
              setUploadedImages([...uploadedImages, ...newImages]);
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header - Using TopHeader component */}
      <TopHeader onSearchClick={() => setShowSearchModal(true)} />

      {/* Post Guidelines Link */}
      <div 
        className="fixed top-11 left-0 right-0 bg-white z-40 px-4 py-2.5"
        style={{ borderBottom: '1px solid #F0F0F0' }}
      >
        <button 
          className="flex items-center gap-1.5 text-xs cursor-pointer active:scale-95 transition-transform"
          style={{ color: '#003F7F' }}
          onClick={() => setShowGuidelines(true)}
        >
          <i className="ri-information-line text-base"></i>
          <span>Post Guidelines</span>
        </button>
      </div>

      {/* Form */}
      <div className="pt-24 px-4 pb-24">
        {/* Visibility */}
        <div className="mb-3" ref={dropdownRef}>
          <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Visibility</label>
          <div className="relative">
            <button 
              onClick={() => setShowVisibilityDropdown(!showVisibilityDropdown)}
              className="w-full px-4 py-2.5 rounded-2xl text-sm flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
              style={{ 
                border: '1px solid #E0E0E0',
                backgroundColor: '#FFFFFF',
                color: '#1F2937'
              }}
            >
              <span>{visibility}</span>
              <i className={`ri-arrow-${showVisibilityDropdown ? 'up' : 'down'}-s-line transition-transform`} style={{ color: '#9CA3AF' }}></i>
            </button>
            
            {showVisibilityDropdown && (
              <div 
                className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl overflow-hidden z-10"
                style={{ 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  border: '1px solid #E0E0E0'
                }}
              >
                {visibilityOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setVisibility(option);
                      setShowVisibilityDropdown(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm cursor-pointer transition-colors"
                    style={{ 
                      backgroundColor: visibility === option ? '#F3F4F6' : '#FFFFFF',
                      color: visibility === option ? '#003F7F' : '#1F2937'
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Text Area */}
        <textarea
          placeholder="What's on your mind?"
          className="w-full px-4 py-3 rounded-2xl text-sm resize-none mb-3 focus:outline-none focus:ring-2"
          style={{ 
            border: '1px solid #E0E0E0',
            color: '#1F2937',
            minHeight: '100px',
            maxHeight: '144px'
          }}
          maxLength={500}
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
        ></textarea>
        <p className="text-xs text-right mb-3" style={{ color: '#9CA3AF' }}>
          {postContent.length}/500
        </p>

        {/* Image Upload */}
        <div className="mb-3">
          <div className="grid grid-cols-3 gap-2">
            {uploadedImages.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden">
                <img src={image} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                  style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                >
                  <i className="ri-close-line text-white text-sm"></i>
                </button>
              </div>
            ))}
            
            {uploadedImages.length < 3 && (
              <label 
                className="aspect-square rounded-xl flex items-center justify-center cursor-pointer transition-colors active:scale-95"
                style={{ backgroundColor: '#F5F5F5' }}
              >
                <i className="ri-camera-line text-2xl" style={{ color: '#9CA3AF' }}></i>
                <input 
                  accept="image/*" 
                  multiple 
                  className="hidden" 
                  type="file"
                  onChange={handleImageUpload}
                />
              </label>
            )}
          </div>
        </div>

        {/* Allow Repost Toggle */}
        <div 
          className="flex items-center justify-between p-3 rounded-xl"
          style={{ backgroundColor: '#F9F9F9' }}
        >
          <span className="text-sm" style={{ color: '#1F2937' }}>Allow others to repost</span>
          <label className="relative inline-block w-12 h-6 cursor-pointer">
            <input
              className="opacity-0 w-0 h-0 peer"
              type="checkbox"
              checked={allowRepost}
              onChange={(e) => setAllowRepost(e.target.checked)}
            />
            <span 
              className="absolute inset-0 rounded-full transition-all"
              style={{ backgroundColor: allowRepost ? '#FF1493' : '#D1D5DB' }}
            ></span>
            <span 
              className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"
              style={{ transform: allowRepost ? 'translateX(24px)' : 'translateX(0)' }}
            ></span>
          </label>
        </div>
      </div>

      {/* Bottom Button */}
      <div 
        className="fixed bottom-16 left-0 right-0 bg-white z-40 p-4"
        style={{ borderTop: '1px solid #E0E0E0' }}
      >
        <button
          disabled={!postContent.trim()}
          className="w-full py-3 px-6 rounded-full text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-95 transition-transform disabled:cursor-not-allowed"
          style={{
            backgroundColor: postContent.trim() ? '#FF1493' : '#CCCCCC',
            boxShadow: postContent.trim() ? '0 2px 4px rgba(255,20,147,0.2)' : 'none'
          }}
        >
          Post
        </button>
      </div>

      {/* Guidelines Modal */}
      {showGuidelines && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
        >
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
            <div 
              className="p-4"
              style={{ backgroundColor: '#FFF0F8' }}
            >
              <p className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Please do NOT...</p>
              <ul className="space-y-1 text-xs leading-relaxed" style={{ color: '#1F2937' }}>
                <li>• Share personal information you wouldn't want public</li>
                <li>• Post promotional or commercial content</li>
                <li>• Share content related to religion or politics</li>
                <li>• Post negative, sensitive, or graphic content</li>
                <li>• Upload photos of people without their consent</li>
                <li>• Share Personal Health Records</li>
                <li>• Misrepresent or impersonate members and healthcare providers</li>
                <li>• Spread misinformation or harmful content</li>
              </ul>
            </div>
            <div className="p-4">
              <p className="text-xs leading-relaxed mb-4" style={{ color: '#6B7280' }}>
                Please share your thoughts with empathy and consideration. Your words can uplift others—let's create a safe, supportive space together.
              </p>
              <label className="flex items-center gap-2 mb-3 cursor-pointer">
                <input
                  className="w-4 h-4 rounded cursor-pointer"
                  style={{ accentColor: '#003F7F' }}
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                />
                <span className="text-xs" style={{ color: '#6B7280' }}>Don't show this again</span>
              </label>
              <button
                onClick={handleUnderstand}
                className="w-full py-2.5 rounded-full text-sm font-semibold text-white cursor-pointer whitespace-nowrap active:scale-95 transition-transform"
                style={{ 
                  backgroundColor: '#FF1493',
                  boxShadow: '0 2px 4px rgba(255,20,147,0.2)'
                }}
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />

      {/* Search Modal */}
      {showSearchModal && (
        <SearchModal onClose={() => setShowSearchModal(false)} />
      )}
    </div>
  );
};

export default CreatePostPage;
