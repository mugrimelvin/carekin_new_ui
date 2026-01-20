import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const JournalPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const linkedMood = location.state?.mood;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState<'private' | 'doctor' | 'group' | 'never'>('private');
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTagModal, setShowTagModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string>('');

  const presetTags = [
    'Symptoms', 'Emotions', 'Milestones', 'Gratitude', 
    'Treatment', 'Family', 'Work', 'Reflections', 
    'Progress', 'Setbacks'
  ];

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setLastSaved('Just now');
    setIsSaving(false);
    navigate('/journal-library');
  };

  const handlePublish = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    navigate('/journal-library');
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const getPrivacyIcon = () => {
    switch (privacy) {
      case 'private': return '🔒';
      case 'doctor': return '👨‍⚕️';
      case 'group': return '👥';
      case 'never': return '❌';
      default: return '🔒';
    }
  };

  const getPrivacyText = () => {
    switch (privacy) {
      case 'private': return 'Private - Only you can see this';
      case 'doctor': return 'Share with Doctor';
      case 'group': return 'Share with Support Group';
      case 'never': return 'Never share';
      default: return 'Private';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">New Journal Entry</h1>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="text-sm font-medium text-pink-500 cursor-pointer"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
        {lastSaved && (
          <div className="px-4 pb-2">
            <p className="text-xs text-gray-500">Saved {lastSaved}</p>
          </div>
        )}
      </div>

      <div className="p-4 pb-24">
        {/* Date/Time */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>

        {/* Linked Mood */}
        {linkedMood && (
          <div className="mb-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3">
            <span className="text-2xl">{linkedMood.emoji}</span>
            <div className="flex-1">
              <p className="text-xs text-gray-500">Linked to your mood</p>
              <p className="text-sm font-medium text-gray-900">
                {linkedMood.mood} ({linkedMood.intensity}/5)
              </p>
            </div>
            <button className="text-xs text-gray-500 cursor-pointer">Remove</button>
          </div>
        )}

        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your entry a title (optional)"
          maxLength={100}
          className="w-full text-xl font-semibold text-gray-900 placeholder-gray-400 border-none outline-none mb-4"
        />

        {/* Content */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write about what's on your mind. This is your private space to express yourself freely."
          className="w-full min-h-[300px] text-base text-gray-800 placeholder-gray-400 border-none outline-none resize-none leading-relaxed"
        />

        {/* Photos */}
        {photos.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-4">
            {photos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                <img src={photo} alt="" className="w-full h-full object-cover" />
                <button className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center cursor-pointer">
                  <i className="ri-close-line text-white text-sm"></i>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        {selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedTags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-medium flex items-center gap-1"
              >
                {tag}
                <button
                  onClick={() => toggleTag(tag)}
                  className="cursor-pointer"
                >
                  <i className="ri-close-line text-xs"></i>
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 cursor-pointer">
            <i className="ri-camera-line"></i>
            Add Photos
          </button>
          <button
            onClick={() => setShowTagModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 cursor-pointer"
          >
            <i className="ri-price-tag-3-line"></i>
            Add Tags
          </button>
        </div>

        {/* Privacy Settings */}
        <div className="border-t border-gray-100 pt-4">
          <button
            onClick={() => setShowPrivacyModal(true)}
            className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{getPrivacyIcon()}</span>
              <div className="text-left">
                <p className="text-sm font-medium text-gray-900">Privacy</p>
                <p className="text-xs text-gray-500">{getPrivacyText()}</p>
              </div>
            </div>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
          </button>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4">
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium cursor-pointer"
          >
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-medium cursor-pointer"
          >
            Publish Entry
          </button>
        </div>
      </div>

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Settings</h3>
            <div className="space-y-2">
              {[
                { value: 'private', icon: '🔒', label: 'Private', desc: 'Only you can see this' },
                { value: 'doctor', icon: '👨‍⚕️', label: 'Share with Doctor', desc: 'Your healthcare provider can view' },
                { value: 'group', icon: '👥', label: 'Share with Support Group', desc: 'Published as anonymous post' },
                { value: 'never', icon: '❌', label: 'Never share', desc: 'Explicitly mark as never shareable' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setPrivacy(option.value as any);
                    setShowPrivacyModal(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer ${
                    privacy === option.value ? 'bg-pink-50 border-2 border-pink-500' : 'bg-gray-50'
                  }`}
                >
                  <span className="text-2xl">{option.icon}</span>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-900">{option.label}</p>
                    <p className="text-xs text-gray-500">{option.desc}</p>
                  </div>
                  {privacy === option.value && (
                    <i className="ri-check-line text-pink-500"></i>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="w-full mt-4 py-2 text-gray-600 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Tag Modal */}
      {showTagModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Tags</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {presetTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-2 rounded-full text-sm font-medium cursor-pointer ${
                    selectedTags.includes(tag)
                      ? 'bg-pink-500 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowTagModal(false)}
              className="w-full py-3 bg-pink-500 text-white rounded-xl font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default JournalPage;
