import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import CustomConfirm from '../../components/base/CustomConfirm';
import SuccessMessage from '../../components/base/SuccessMessage';
import LinkAppointmentModal from '../appointments/components/LinkAppointmentModal';

interface MoodContext {
  emoji: string;
  name: string;
  intensity: number;
}

interface JournalEntry {
  id: string;
  date: string;
  mood?: MoodContext;
  title: string;
  content: string;
  photos: string[];
  tags: string[];
  privacy: 'private' | 'doctor' | 'group' | 'never';
}

const JournalEntryPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const moodContext = location.state?.mood as MoodContext | undefined;
  const existingEntry = location.state?.entry as JournalEntry | undefined;
  const isEditing = !!existingEntry;

  const [entryDate, setEntryDate] = useState(existingEntry ? new Date(existingEntry.date) : new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [linkedMood, setLinkedMood] = useState<MoodContext | null>(existingEntry?.mood || moodContext || null);
  const [showMoodPicker, setShowMoodPicker] = useState(false);
  const [title, setTitle] = useState(existingEntry?.title || '');
  const [content, setContent] = useState(existingEntry?.content || '');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isBulletList, setIsBulletList] = useState(false);
  const [isNumberedList, setIsNumberedList] = useState(false);
  const [photos, setPhotos] = useState<string[]>(existingEntry?.photos || []);
  const [selectedTags, setSelectedTags] = useState<string[]>(existingEntry?.tags || []);
  const [showTagSelector, setShowTagSelector] = useState(false);
  const [customTag, setCustomTag] = useState('');
  const [privacySetting, setPrivacySetting] = useState<'private' | 'doctor' | 'group' | 'never'>(existingEntry?.privacy || 'private');
  const [showPrivacyOptions, setShowPrivacyOptions] = useState(false);
  const [showPrivacyWarning, setShowPrivacyWarning] = useState(false);
  const [pendingPrivacySetting, setPendingPrivacySetting] = useState<'private' | 'doctor' | 'group' | 'never'>('private');
  const [showRelatedEntries, setShowRelatedEntries] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showLinkAppointmentModal, setShowLinkAppointmentModal] = useState(false);

  const presetTags = [
    'Symptoms', 'Emotions', 'Milestones', 'Gratitude', 'Treatment',
    'Family', 'Work', 'Reflections', 'Progress', 'Setbacks'
  ];

  // 10 Moods
  const moods = [
    { emoji: '😊', name: 'Happy', color: '#FFD700' },
    { emoji: '🙏', name: 'Grateful', color: '#10B981' },
    { emoji: '🌱', name: 'Hopeful', color: '#F59E0B' },
    { emoji: '😐', name: 'Neutral', color: '#D4C5A9' },
    { emoji: '😟', name: 'Worried', color: '#E6C35C' },
    { emoji: '😰', name: 'Anxious', color: '#9333EA' },
    { emoji: '😢', name: 'Sad', color: '#3B82F6' },
    { emoji: '😤', name: 'Frustrated', color: '#FF6347' },
    { emoji: '😡', name: 'Angry', color: '#DC2626' },
    { emoji: '😓', name: 'Overwhelmed', color: '#4B5563' }
  ];

  const relatedEntries = [
    { date: 'December 5, 2024', preview: 'You wrote about similar feelings...', id: '1' },
    { date: 'November 28, 2024', preview: 'Feeling anxious about upcoming appointment...', id: '2' }
  ];

  // Auto-save every 30 seconds
  useEffect(() => {
    const autoSave = setInterval(() => {
      if (content.trim() || title.trim()) {
        setLastSaved(new Date());
      }
    }, 30000);

    return () => clearInterval(autoSave);
  }, [content, title]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && photos.length < 10) {
      const newPhotos = Array.from(files).slice(0, 10 - photos.length).map(file => URL.createObjectURL(file));
      setPhotos([...photos, ...newPhotos]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const addCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags([...selectedTags, customTag.trim()]);
      setCustomTag('');
    }
  };

  const handlePrivacyChange = (setting: 'private' | 'doctor' | 'group' | 'never') => {
    if (privacySetting === 'private' && setting !== 'private') {
      setPendingPrivacySetting(setting);
      setShowPrivacyWarning(true);
      setShowPrivacyOptions(false);
    } else {
      setPrivacySetting(setting);
      setShowPrivacyOptions(false);
    }
  };

  const confirmPrivacyChange = () => {
    setPrivacySetting(pendingPrivacySetting);
    setShowPrivacyWarning(false);
  };

  const handleSaveDraft = () => {
    setLastSaved(new Date());
    setSuccessMessage('Draft saved successfully!');
    setShowSuccessMessage(true);
  };

  const handlePublish = () => {
    if (!content.trim()) {
      setSuccessMessage('Please write something before publishing.');
      setShowSuccessMessage(true);
      return;
    }
    setLastSaved(new Date());
    setSuccessMessage(isEditing ? 'Journal entry updated!' : 'Journal entry published!');
    setShowSuccessMessage(true);
    setTimeout(() => {
      navigate('/journal-library');
    }, 1500);
  };

  const handleDelete = () => {
    setShowDeleteConfirm(false);
    navigate(-1);
  };

  const handleLinkAppointment = (appointmentId: string) => {
    setSuccessMessage('Linked to appointment successfully!');
    setShowSuccessMessage(true);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  const applyFormatting = (format: 'bold' | 'italic' | 'bullet' | 'numbered') => {
    if (format === 'bold') setIsBold(!isBold);
    if (format === 'italic') setIsItalic(!isItalic);
    if (format === 'bullet') {
      setIsBulletList(!isBulletList);
      setIsNumberedList(false);
    }
    if (format === 'numbered') {
      setIsNumberedList(!isNumberedList);
      setIsBulletList(false);
    }
  };

  const handleMoodSelect = (mood: typeof moods[0]) => {
    setLinkedMood({
      emoji: mood.emoji,
      name: mood.name,
      intensity: 3 // Default intensity
    });
    setShowMoodPicker(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <SuccessMessage
        isVisible={showSuccessMessage}
        message={successMessage}
        onClose={() => setShowSuccessMessage(false)}
      />

      {/* Header - REDUCED SIZE */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4" style={{ paddingTop: '8px', paddingBottom: '8px' }}>
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-base font-semibold text-gray-900">{isEditing ? 'Edit Journal' : 'Journal Entry'}</h1>
          <button
            onClick={handleSaveDraft}
            className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap"
          >
            Save
          </button>
        </div>
        {lastSaved && (
          <div className="px-4 pb-2">
            <p className="text-xs text-gray-500 text-center">
              Saved {lastSaved.toLocaleTimeString()}
            </p>
          </div>
        )}
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Date/Time Stamp */}
        <div>
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2 cursor-pointer"
          >
            <i className="ri-calendar-line"></i>
            {formatDate(entryDate)}
          </button>
        </div>

        {/* UPDATED: Mood Emoji Picker with Intensity Slider */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-3 block">How're you feeling today?</label>
          
          {/* Collapsed Mood Selector */}
          {!linkedMood && (
            <button
              onClick={() => setShowMoodPicker(!showMoodPicker)}
              className="w-full p-4 bg-gray-50 border-2 border-gray-200 rounded-xl flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <span className="text-sm text-gray-600">Select your mood</span>
              <i className={`ri-arrow-${showMoodPicker ? 'up' : 'down'}-s-line text-xl text-gray-600`}></i>
            </button>
          )}

          {/* Mood Picker Modal */}
          {showMoodPicker && (
            <div className="mt-3 p-4 bg-white border-2 border-gray-200 rounded-xl space-y-4">
              <div className="flex flex-wrap gap-2">
                {moods.map((mood) => (
                  <button
                    key={mood.name}
                    onClick={() => {
                      setLinkedMood({
                        emoji: mood.emoji,
                        name: mood.name,
                        intensity: 3
                      });
                      setShowMoodPicker(false);
                    }}
                    className="w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all cursor-pointer hover:scale-105 bg-gray-50 hover:bg-gray-100"
                    title={mood.name}
                  >
                    {mood.emoji}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Mood with Intensity Slider */}
          {linkedMood && (
            <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{linkedMood.emoji}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      You're feeling {linkedMood.name}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setLinkedMood(null);
                    setShowMoodPicker(true);
                  }}
                  className="p-2 hover:bg-purple-100 rounded-full cursor-pointer"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>

              {/* Intensity Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">How strongly are you feeling this?</label>
                  <span className="text-sm font-bold text-purple-600">{linkedMood.intensity}/5</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={linkedMood.intensity}
                  onChange={(e) => setLinkedMood({ ...linkedMood, intensity: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-gray-500">Barely felt</span>
                  <span className="text-xs text-gray-500">Strongly felt</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Title Field */}
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value.slice(0, 100))}
            placeholder="Give your entry a title (optional)"
            className="w-full text-xl font-semibold text-gray-900 bg-transparent border-none outline-none placeholder-gray-400"
          />
          <p className="text-xs text-gray-500 mt-1">{title.length}/100</p>
        </div>

        {/* Rich Text Editor Toolbar */}
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <button
            onClick={() => applyFormatting('bold')}
            className={`p-2 rounded cursor-pointer ${isBold ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <i className="ri-bold text-gray-700"></i>
          </button>
          <button
            onClick={() => applyFormatting('italic')}
            className={`p-2 rounded cursor-pointer ${isItalic ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <i className="ri-italic text-gray-700"></i>
          </button>
          <button
            onClick={() => applyFormatting('bullet')}
            className={`p-2 rounded cursor-pointer ${isBulletList ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <i className="ri-list-unordered text-gray-700"></i>
          </button>
          <button
            onClick={() => applyFormatting('numbered')}
            className={`p-2 rounded cursor-pointer ${isNumberedList ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <i className="ri-list-ordered text-gray-700"></i>
          </button>
        </div>

        {/* Journal Content */}
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write about what's on your mind. This is your private space to express yourself freely."
            className={`w-full min-h-[300px] text-base text-gray-900 bg-transparent border-none outline-none placeholder-gray-400 resize-none ${isBold ? 'font-bold' : ''} ${isItalic ? 'italic' : ''}`}
            style={{ lineHeight: '1.6' }}
          />
        </div>

        {/* Photo Attachments */}
        <div>
          <label className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
            <i className="ri-camera-line text-xl text-gray-600"></i>
            <span className="text-sm font-medium text-gray-700">Add Photos</span>
            <span className="text-xs text-gray-500 ml-auto">{photos.length}/10</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="hidden"
              disabled={photos.length >= 10}
            />
          </label>

          {photos.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mt-3">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square">
                  <img src={photo} alt={`Upload ${index + 1}`} className="w-full h-full object-cover rounded-lg" />
                  <button
                    onClick={() => removePhoto(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 cursor-pointer"
                  >
                    <i className="ri-close-line text-sm"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tags Section */}
        <div>
          <button
            onClick={() => setShowTagSelector(!showTagSelector)}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 w-full cursor-pointer"
          >
            <i className="ri-price-tag-3-line text-xl text-gray-600"></i>
            <span className="text-sm font-medium text-gray-700">Add Tags</span>
            {selectedTags.length > 0 && (
              <span className="ml-auto text-xs text-gray-500">{selectedTags.length} selected</span>
            )}
          </button>

          {showTagSelector && (
            <div className="mt-3 p-4 bg-white border border-gray-200 rounded-lg space-y-3">
              <div className="flex flex-wrap gap-2">
                {presetTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap ${
                      selectedTags.includes(tag)
                        ? 'bg-pink-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  placeholder="Create custom tag..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && addCustomTag()}
                />
                <button
                  onClick={addCustomTag}
                  className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {selectedTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium flex items-center gap-1"
                >
                  {tag}
                  <button onClick={() => toggleTag(tag)} className="hover:text-pink-900 cursor-pointer">
                    <i className="ri-close-line"></i>
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Privacy Settings */}
        <div>
          <button
            onClick={() => setShowPrivacyOptions(!showPrivacyOptions)}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 w-full cursor-pointer"
          >
            <i className={`ri-${privacySetting === 'private' ? 'lock' : privacySetting === 'doctor' ? 'stethoscope' : privacySetting === 'group' ? 'group' : 'forbid'}-line text-xl text-gray-600`}></i>
            <span className="text-sm font-medium text-gray-700">
              {privacySetting === 'private' && 'Private - Only you can see this'}
              {privacySetting === 'doctor' && 'Share with Doctor'}
              {privacySetting === 'group' && 'Share with Support Group'}
              {privacySetting === 'never' && 'Never share'}
            </span>
            <i className="ri-arrow-down-s-line ml-auto text-gray-500"></i>
          </button>

          {showPrivacyOptions && (
            <div className="mt-2 p-2 bg-white border border-gray-200 rounded-lg space-y-1">
              <button
                onClick={() => handlePrivacyChange('private')}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <i className="ri-lock-line text-xl text-gray-600"></i>
                <span className="text-sm text-gray-700">Private - Only you can see this</span>
              </button>
              <button
                onClick={() => handlePrivacyChange('doctor')}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <i className="ri-stethoscope-line text-xl text-gray-600"></i>
                <span className="text-sm text-gray-700">Share with Doctor</span>
              </button>
              <button
                onClick={() => handlePrivacyChange('group')}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <i className="ri-group-line text-xl text-gray-600"></i>
                <span className="text-sm text-gray-700">Share with Support Group</span>
              </button>
              <button
                onClick={() => handlePrivacyChange('never')}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <i className="ri-forbid-line text-xl text-gray-600"></i>
                <span className="text-sm text-gray-700">Never share</span>
              </button>
            </div>
          )}
        </div>

        {/* Related Entries */}
        {linkedMood && !isEditing && (
          <div>
            <button
              onClick={() => setShowRelatedEntries(!showRelatedEntries)}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 w-full cursor-pointer"
            >
              <i className="ri-links-line"></i>
              Related Entries
              <i className={`ri-arrow-${showRelatedEntries ? 'up' : 'down'}-s-line ml-auto`}></i>
            </button>

            {showRelatedEntries && (
              <div className="mt-3 space-y-2">
                {relatedEntries.map((entry, index) => (
                  <div
                    key={index}
                    onClick={() => navigate(`/journal-entry-detail/${entry.id}`)}
                    className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <p className="text-xs text-gray-500">{entry.date}</p>
                    <p className="text-sm text-gray-700 mt-1">{entry.preview}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex gap-3 pt-6">
          <button
            onClick={handleSaveDraft}
            className="flex-1 px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 cursor-pointer whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="flex-1 px-4 py-3 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap"
          >
            {isEditing ? 'Update Entry' : 'Publish Entry'}
          </button>
        </div>

        {/* Quick Actions Toolbar */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/mytracker')}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <i className="ri-line-chart-line text-2xl text-gray-600"></i>
              <span className="text-xs text-gray-700">View Moods</span>
            </button>
            <button
              onClick={() => setShowLinkAppointmentModal(true)}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <i className="ri-calendar-check-line text-2xl text-gray-600"></i>
              <span className="text-xs text-gray-700">Link Appointment</span>
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full text-sm text-red-600 hover:text-red-700 py-2 cursor-pointer"
        >
          Delete Draft
        </button>
      </div>

      {/* Privacy Warning Modal */}
      <CustomConfirm
        isOpen={showPrivacyWarning}
        onClose={() => setShowPrivacyWarning(false)}
        onConfirm={confirmPrivacyChange}
        title="Change Privacy Setting?"
        message={`Are you sure? This will make your entry visible to ${
          pendingPrivacySetting === 'doctor' ? 'your healthcare provider' :
          pendingPrivacySetting === 'group' ? 'your support group' :
          'no one'
        }.`}
        confirmText="Confirm"
        type="warning"
      />

      {/* Delete Confirmation Modal */}
      <CustomConfirm
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Draft?"
        message="This action cannot be undone. Your draft will be permanently deleted."
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      {/* Link Appointment Modal */}
      <LinkAppointmentModal
        isOpen={showLinkAppointmentModal}
        onClose={() => setShowLinkAppointmentModal(false)}
        onLink={handleLinkAppointment}
      />
    </div>
  );
};

export default JournalEntryPage;
