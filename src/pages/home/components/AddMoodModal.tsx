import { useState, useRef, useEffect } from 'react';

interface AddMoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMoodAdded: (mood: { emoji: string; mood: string; caption: string; intensity: number; contextTags: string[] }) => void; // CHANGED: tags → contextTags
}

const moods = [
  { emoji: '😊', label: 'Happy', description: 'Feeling joyful', color: 'bg-yellow-100', bgColor: '#FEF3C7', borderColor: '#FDE047' },
  { emoji: '🙏', label: 'Grateful', description: 'Appreciating', color: 'bg-green-100', bgColor: '#D1FAE5', borderColor: '#34D399' },
  { emoji: '🌱', label: 'Hopeful', description: 'Optimistic', color: 'bg-amber-100', bgColor: '#FEF3C7', borderColor: '#FBBF24' },
  { emoji: '😐', label: 'Neutral', description: 'Just okay', color: 'bg-stone-100', bgColor: '#F5F5DC', borderColor: '#D4C5A9' },
  { emoji: '😟', label: 'Worried', description: 'Concerned', color: 'bg-yellow-100', bgColor: '#FEF3C7', borderColor: '#E6C35C' },
  { emoji: '😰', label: 'Anxious', description: 'Nervous', color: 'bg-purple-100', bgColor: '#EDE9FE', borderColor: '#A78BFA' },
  { emoji: '😢', label: 'Sad', description: 'Feeling down', color: 'bg-blue-100', bgColor: '#DBEAFE', borderColor: '#60A5FA' },
  { emoji: '😤', label: 'Frustrated', description: 'Annoyed', color: 'bg-orange-100', bgColor: '#FFEBE5', borderColor: '#FF6347' },
  { emoji: '😡', label: 'Angry', description: 'Upset', color: 'bg-red-100', bgColor: '#FEE2E2', borderColor: '#EF4444' },
  { emoji: '😓', label: 'Overwhelmed', description: 'Too much', color: 'bg-gray-100', bgColor: '#E5E7EB', borderColor: '#6B7280' },
];

const contextTags = [
  { icon: '🏥', label: 'Health symptoms' },
  { icon: '💊', label: 'Medication side effects' },
  { icon: '👨‍⚕️', label: 'Doctor appointment' },
  { icon: '👪', label: 'Family/relationships' },
  { icon: '💼', label: 'Work/finances' },
  { icon: '🏠', label: 'Home life' },
  { icon: '🌙', label: 'Sleep quality' },
  { icon: '🍽️', label: 'Eating/appetite' },
  { icon: '⚡', label: 'Energy levels' },
  { icon: '🧘', label: 'Self-care activities' },
];

const AddMoodModal = ({ isOpen, onClose, onMoodAdded }: AddMoodModalProps) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [caption, setCaption] = useState('');
  const [intensity, setIntensity] = useState(3);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 24;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [caption]);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        setScrollPosition(scrollContainerRef.current.scrollLeft);
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  if (!isOpen) return null;

  const handleShare = async () => {
    if (selectedMood !== null) {
      setIsSubmitting(true);
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setShowSuccess(true);
      
      setTimeout(() => {
        onMoodAdded({
          emoji: moods[selectedMood].emoji,
          mood: moods[selectedMood].label,
          caption: caption,
          intensity: intensity,
          contextTags: selectedTags // CHANGED: tags → contextTags
        });
        onClose();
        setSelectedMood(null);
        setCaption('');
        setIntensity(3);
        setSelectedTags([]);
        setIsSubmitting(false);
        setShowSuccess(false);
      }, 1000);
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const getPlaceholder = () => {
    if (selectedMood === null) return 'How are you feeling today?';
    return `What makes you ${moods[selectedMood].label.toLowerCase()} today?`;
  };

  const getIntensityColor = (level: number) => {
    const colors = ['#D1D5DB', '#93C5FD', '#60A5FA', '#F97316', '#DC2626'];
    return colors[level - 1];
  };

  const showLeftArrow = scrollPosition > 10;
  const showRightArrow = scrollContainerRef.current 
    ? scrollPosition < (scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth - 10)
    : true;

  const scrollMoods = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end animate-fade-in">
      <div className="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style>{`
          div::-webkit-scrollbar { display: none; }
        `}</style>
        <div className="p-6 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold" style={{ color: '#1F2937' }}>How are you feeling?</h2>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-close-line text-2xl" style={{ color: '#6B7280' }}></i>
            </button>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-5">
            <p className="text-xs leading-relaxed" style={{ color: '#6B7280' }}>
              Your mood will be visible to your Kins for 24 hours. Share how you're feeling to let them support you better. 💙
            </p>
          </div>

          {/* Quick Action: Track Symptoms */}
          <button
            onClick={() => {
              onClose();
              window.REACT_APP_NAVIGATE('/symptom-tracker');
            }}
            className="w-full mb-4 p-3 rounded-xl flex items-center gap-3 cursor-pointer active:scale-98 transition-all"
            style={{ backgroundColor: '#FFF0F8', border: '1px solid #FFB3D9' }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FF1493' }}>
              <i className="ri-heart-pulse-line text-white text-lg"></i>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold" style={{ color: '#1F2937' }}>Track Symptoms</p>
              <p className="text-xs" style={{ color: '#666666' }}>Log your physical symptoms today</p>
            </div>
            <i className="ri-arrow-right-s-line text-xl" style={{ color: '#FF1493' }}></i>
          </button>

          {/* Mood Input Field - FIXED EMOJI POSITION */}
          <div className="mb-5">
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={caption}
                onChange={(e) => {
                  if (e.target.value.length <= 280) {
                    setCaption(e.target.value);
                  }
                }}
                placeholder={getPlaceholder()}
                className="w-full p-4 pr-12 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none overflow-hidden"
                style={{ 
                  borderColor: selectedMood !== null ? '#FF1493' : '#E0E0E0',
                  minHeight: '56px',
                  lineHeight: '24px'
                }}
                rows={1}
              />
              {selectedMood !== null && (
                <div className="absolute right-3 top-3 w-8 h-8 rounded-full flex items-center justify-center" style={{ border: '2px solid #E0E0E0', backgroundColor: '#FFFFFF' }}>
                  <span className="text-xl flex items-center justify-center" style={{ marginTop: '-1px' }}>{moods[selectedMood].emoji}</span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center mt-2 px-1">
              {caption.length > 0 ? (
                <div className="flex items-center gap-1">
                  <i className="ri-lock-line text-xs" style={{ color: '#9CA3AF' }}></i>
                  <span className="text-xs italic" style={{ color: '#9CA3AF' }}>
                    This note is only visible to your Kins
                  </span>
                </div>
              ) : (
                <span className="text-xs" style={{ color: '#9CA3AF' }}>
                  {selectedMood === null ? 'Select your mood below' : 'Share what\'s on your mind (optional)'}
                </span>
              )}
              <span className="text-xs" style={{ color: '#9CA3AF' }}>{caption.length}/280</span>
            </div>
          </div>

          {/* Mood Selection - SMALLER ROUNDED SQUARES */}
          <div className="mb-6">
            <label className="block text-base font-semibold mb-3" style={{ color: '#1F2937' }}>Select your mood</label>
            <div className="relative">
              {/* Left Arrow */}
              {showLeftArrow && (
                <button
                  onClick={() => scrollMoods('left')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                  style={{ marginTop: '-10px' }}
                >
                  <i className="ri-arrow-left-s-line text-xl" style={{ color: '#6B7280' }}></i>
                </button>
              )}
              
              {/* Mood Cards - SMALLER SIZE */}
              <div 
                ref={scrollContainerRef}
                className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth"
              >
                {moods.map((mood, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedMood(index)}
                    className={`flex-shrink-0 flex flex-col items-center justify-center p-2 cursor-pointer transition-all active:scale-95 ${
                      selectedMood === index
                        ? 'shadow-md'
                        : 'bg-white border-gray-200'
                    }`}
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '16px', // More square-like
                      backgroundColor: selectedMood === index ? mood.bgColor : '#FFFFFF',
                      border: `2px solid ${selectedMood === index ? mood.borderColor : '#E5E7EB'}`,
                      boxShadow: selectedMood === index ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
                    }}
                  >
                    <span className="text-2xl mb-0.5">{mood.emoji}</span>
                    <span className="text-[10px] font-semibold text-center leading-tight" style={{ color: '#1F2937' }}>{mood.label}</span>
                  </button>
                ))}
              </div>

              {/* Right Arrow */}
              {showRightArrow && (
                <button
                  onClick={() => scrollMoods('right')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer active:scale-95 transition-all"
                  style={{ marginTop: '-10px' }}
                >
                  <i className="ri-arrow-right-s-line text-xl" style={{ color: '#6B7280' }}></i>
                </button>
              )}
            </div>
          </div>

          {/* Intensity Slider */}
          {selectedMood !== null && (
            <div className="mb-6 animate-fade-in">
              <label className="block text-base font-semibold mb-3" style={{ color: '#1F2937' }}>How strongly are you feeling this?</label>
              <div className="px-2">
                {/* Color-coded slider bar */}
                <div className="relative h-3 rounded-full overflow-hidden mb-4" style={{ backgroundColor: '#E5E7EB' }}>
                  <div 
                    className="absolute top-0 left-0 h-full transition-all duration-300 rounded-full"
                    style={{ 
                      width: `${(intensity / 5) * 100}%`,
                      background: `linear-gradient(to right, ${getIntensityColor(1)}, ${getIntensityColor(intensity)})`
                    }}
                  />
                  {/* Slider dots */}
                  <div className="absolute inset-0 flex justify-between items-center px-0.5">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        onClick={() => setIntensity(level)}
                        className="w-7 h-7 rounded-full border-2 border-white cursor-pointer transition-all active:scale-95 z-10"
                        style={{
                          backgroundColor: intensity >= level ? getIntensityColor(level) : '#FFFFFF',
                          transform: intensity === level ? 'scale(1.3)' : 'scale(1)',
                          boxShadow: intensity === level ? '0 2px 8px rgba(0,0,0,0.2)' : 'none'
                        }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between px-1">
                  <span className="text-xs" style={{ color: '#9CA3AF' }}>Barely felt</span>
                  <span className="text-xs" style={{ color: '#9CA3AF' }}>Strongly felt</span>
                </div>
              </div>
            </div>
          )}

          {/* Context Tags */}
          {selectedMood !== null && (
            <div className="mb-6 animate-fade-in">
              <label className="block text-base font-semibold mb-1" style={{ color: '#1F2937' }}>
                What's influencing how you feel? (Optional)
              </label>
              <p className="text-xs mb-3" style={{ color: '#9CA3AF' }}>Select all that apply</p>
              <div className="grid grid-cols-2 gap-2">
                {contextTags.map((tag, index) => (
                  <button
                    key={index}
                    onClick={() => toggleTag(tag.label)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-full text-xs font-medium cursor-pointer transition-all active:scale-95 ${
                      selectedTags.includes(tag.label)
                        ? 'text-white shadow-md'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                    style={{
                      backgroundColor: selectedTags.includes(tag.label) ? '#FF1493' : undefined,
                      transition: 'all 200ms ease'
                    }}
                  >
                    <span className="text-lg">{tag.icon}</span>
                    <span className="truncate">{tag.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Share Button */}
          <button
            onClick={handleShare}
            disabled={selectedMood === null || isSubmitting}
            className={`w-full py-3.5 px-4 rounded-full font-semibold text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 ${
              selectedMood !== null && !isSubmitting
                ? 'text-white'
                : 'cursor-not-allowed'
            }`}
            style={{ 
              backgroundColor: selectedMood !== null && !isSubmitting ? '#FF1493' : '#CCCCCC',
              color: selectedMood !== null && !isSubmitting ? '#FFFFFF' : '#9CA3AF',
              boxShadow: selectedMood !== null && !isSubmitting ? '0 4px 12px rgba(255,20,147,0.3)' : 'none'
            }}
          >
            {isSubmitting ? (
              <>
                <i className="ri-loader-4-line text-lg animate-spin"></i>
                <span>Sharing...</span>
              </>
            ) : showSuccess ? (
              <>
                <i className="ri-check-line text-lg"></i>
                <span>Shared!</span>
              </>
            ) : (
              'Share Mood'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMoodModal;