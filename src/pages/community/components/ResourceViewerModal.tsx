import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface ResourceViewerModalProps {
  resource: any;
  onClose: () => void;
}

const ResourceViewerModal = ({ resource, onClose }: ResourceViewerModalProps) => {
  const navigate = useNavigate();
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [rating, setRating] = useState(resource.rating || 0);
  const [hasRated, setHasRated] = useState(false);
  const [showShareKinsModal, setShowShareKinsModal] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleRate = (stars: number) => {
    setRating(stars);
    setHasRated(true);
  };

  const handleShare = (method: string) => {
    if (method === 'kins') {
      setShowShareOptions(false);
      setShowShareKinsModal(true);
    } else if (method === 'copy') {
      navigator.clipboard.writeText(`https://carekin.app/resource/${resource.id || 'resource'}`);
      setShowShareOptions(false);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } else if (method === 'external') {
      if (navigator.share) {
        navigator.share({
          title: resource.title,
          text: resource.description,
          url: `https://carekin.app/resource/${resource.id || 'resource'}`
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

  const handleRead = () => {
    if (resource.title === 'Kenya Income Tax Exemption for PWD' || resource.type === 'PDF' || resource.type === 'Article') {
      navigate('/resource-reader', { state: { resource } });
    }
  };

  const handleComment = () => {
    navigate('/resource-reader', { state: { resource, openComments: true } });
  };

  const handlePlayPause = () => {
    if (resource.type === 'Video' && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else if (resource.type === 'Audio' && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Get action button text based on resource type
  const getActionButtonText = () => {
    if (resource.type === 'Video') return 'Watch';
    if (resource.type === 'Audio' || resource.type === 'Podcast') return 'Listen';
    return 'Read';
  };

  const getActionButtonIcon = () => {
    if (resource.type === 'Video') return 'ri-play-circle-line';
    if (resource.type === 'Audio' || resource.type === 'Podcast') return 'ri-headphone-line';
    return 'ri-book-open-line';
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
        style={{ maxHeight: '85vh' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 cursor-pointer active:scale-95 transition-all"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <i className="ri-close-line text-white text-lg"></i>
        </button>

        <div className="overflow-y-auto" style={{ maxHeight: '85vh' }}>
          {/* Media Player or Banner */}
          {resource.type === 'Video' ? (
            <div className="relative h-48 bg-black">
              <video 
                ref={videoRef}
                className="w-full h-full object-contain"
                poster={resource.image}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                controls
              >
                <source src={`https://example.com/video/${resource.id}.mp4`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ) : resource.type === 'Audio' ? (
            <div className="relative h-48" style={{ backgroundColor: '#F3F4F6' }}>
              <img alt={resource.title} className="w-full h-full object-cover object-top opacity-30" src={resource.image} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <i className="ri-music-2-line text-6xl mb-4" style={{ color: '#9333EA' }}></i>
                <audio 
                  ref={audioRef}
                  className="w-4/5"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  controls
                >
                  <source src={`https://example.com/audio/${resource.id}.mp3`} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>
          ) : (
            <div className="relative h-48">
              <img alt={resource.title} className="w-full h-full object-cover object-top" src={resource.image} />
            </div>
          )}

          <div className="p-4">
            {/* Category & Type */}
            <div className="flex items-center gap-2 mb-3">
              <span 
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ backgroundColor: '#A855F7', color: '#FFFFFF' }}
              >
                {resource.category}
              </span>
              <span 
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ backgroundColor: '#E5E7EB', color: '#666666' }}
              >
                {resource.type}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-lg font-bold mb-2" style={{ color: '#003F7F' }}>{resource.title}</h2>

            {/* Author */}
            <p className="text-sm mb-3" style={{ color: '#9CA3AF' }}>By {resource.author}</p>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#666666' }}>{resource.description}</p>

            {/* Stats */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b" style={{ borderColor: '#F0F0F0' }}>
              <div className="flex items-center gap-1 text-sm" style={{ color: '#9CA3AF' }}>
                <i className="ri-eye-line"></i>
                <span>{resource.views} views</span>
              </div>
              <div className="flex items-center gap-1 text-sm" style={{ color: '#9CA3AF' }}>
                <i className="ri-chat-3-line"></i>
                <span>{resource.comments} comments</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <i className="ri-star-fill" style={{ color: '#FBBF24' }}></i>
                <span style={{ color: '#1F2937' }}>{rating.toFixed(1)}</span>
              </div>
            </div>

            {/* Rating Section */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>
                {hasRated ? 'Thank you for your rating!' : 'Rate this resource'}
              </p>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRate(star)}
                    className="cursor-pointer active:scale-95 transition-transform"
                  >
                    <i 
                      className={`${rating >= star ? 'ri-star-fill' : 'ri-star-line'} text-2xl`}
                      style={{ color: rating >= star ? '#FBBF24' : '#D1D5DB' }}
                    ></i>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between px-4 py-4 border-t" style={{ borderColor: '#F0F0F0' }}>
              <button
                onClick={handleComment}
                className="flex items-center gap-1 text-sm font-medium cursor-pointer active:scale-95 transition-transform"
                style={{ color: '#003F7F' }}
              >
                <i className="ri-chat-3-line text-base"></i>
                <span>Comment</span>
              </button>
              <button
                onClick={handleRead}
                className="flex items-center gap-1 text-sm font-medium cursor-pointer active:scale-95 transition-transform"
                style={{ color: '#003F7F' }}
              >
                <i className={`${getActionButtonIcon()} text-base`}></i>
                <span>{getActionButtonText()}</span>
              </button>
              <button
                onClick={() => setShowShareOptions(true)}
                className="flex items-center gap-1 text-sm font-medium cursor-pointer active:scale-95 transition-transform"
                style={{ color: '#003F7F' }}
              >
                <i className="ri-share-line text-base"></i>
                <span>Share</span>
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
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Resource</h3>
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
    </>
  );
};

export default ResourceViewerModal;