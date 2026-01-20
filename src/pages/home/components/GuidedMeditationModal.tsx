import { useState, useEffect } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface GuidedMeditationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const meditations = [
  {
    id: 1,
    title: 'Body Scan Meditation',
    duration: '10 min',
    description: 'Release tension and connect with your body',
    image: 'https://readdy.ai/api/search-image?query=peaceful%20woman%20meditating%20in%20serene%20minimalist%20room%20with%20soft%20natural%20lighting%20and%20plants%20creating%20calm%20atmosphere%20for%20body%20scan%20meditation%20practice&width=400&height=300&seq=meditation1&orientation=landscape',
  },
  {
    id: 2,
    title: 'Mindful Breathing',
    duration: '7 min',
    description: 'Focus on your breath to calm your mind',
    image: 'https://readdy.ai/api/search-image?query=tranquil%20meditation%20scene%20with%20person%20sitting%20peacefully%20focusing%20on%20breathing%20exercises%20in%20minimalist%20zen%20space%20with%20soft%20ambient%20lighting&width=400&height=300&seq=meditation2&orientation=landscape',
  },
  {
    id: 3,
    title: 'Loving Kindness',
    duration: '12 min',
    description: 'Cultivate compassion for yourself and others',
    image: 'https://readdy.ai/api/search-image?query=warm%20peaceful%20meditation%20setting%20with%20person%20in%20lotus%20position%20surrounded%20by%20soft%20golden%20light%20representing%20loving%20kindness%20and%20compassion%20practice&width=400&height=300&seq=meditation3&orientation=landscape',
  },
  {
    id: 4,
    title: 'Sleep Meditation',
    duration: '15 min',
    description: 'Gentle guidance to help you fall asleep',
    image: 'https://readdy.ai/api/search-image?query=calming%20nighttime%20meditation%20scene%20with%20peaceful%20atmosphere%20soft%20moonlight%20and%20serene%20environment%20perfect%20for%20sleep%20meditation%20and%20relaxation&width=400&height=300&seq=meditation4&orientation=landscape',
  },
];

const GuidedMeditationModal = ({ isOpen, onClose }: GuidedMeditationModalProps) => {
  const [selectedMeditation, setSelectedMeditation] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    if (!isPlaying || selectedMeditation === null) return;

    const meditation = meditations.find(m => m.id === selectedMeditation);
    const totalSeconds = parseInt(meditation?.duration || '10') * 60;

    const interval = setInterval(() => {
      setTimeElapsed((prev) => {
        const newTime = prev + 1;
        setProgress((newTime / totalSeconds) * 100);
        
        if (newTime >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, selectedMeditation]);

  const handleSelectMeditation = (id: number) => {
    setSelectedMeditation(id);
    setProgress(0);
    setTimeElapsed(0);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
    setTimeElapsed(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const selectedMeditationData = meditations.find(m => m.id === selectedMeditation);

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} title="Guided Meditation">
      <div className="p-6">
        {selectedMeditation === null ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">
              Choose a meditation to begin your practice
            </p>
            {meditations.map((meditation) => (
              <button
                key={meditation.id}
                onClick={() => handleSelectMeditation(meditation.id)}
                className="w-full bg-white border border-gray-200 rounded-lg p-4 hover:border-pink-300 hover:shadow-md transition-all text-left"
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 flex-shrink-0">
                    <img
                      src={meditation.image}
                      alt={meditation.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-semibold text-gray-900">{meditation.title}</h4>
                      <span className="text-xs text-pink-500 font-medium bg-pink-50 px-2 py-1 rounded whitespace-nowrap">
                        {meditation.duration}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{meditation.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            {/* Meditation Player */}
            <div className="mb-6">
              <div className="w-full h-48 mb-4">
                <img
                  src={selectedMeditationData?.image}
                  alt={selectedMeditationData?.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {selectedMeditationData?.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedMeditationData?.description}
              </p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>{formatTime(timeElapsed)}</span>
                  <span>{selectedMeditationData?.duration}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  onClick={handleReset}
                  className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <i className="ri-restart-line text-xl text-gray-700"></i>
                </button>
                <button
                  onClick={handlePlayPause}
                  className="w-16 h-16 flex items-center justify-center bg-pink-500 rounded-full hover:bg-pink-600 transition-colors shadow-lg"
                >
                  <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-2xl text-white`}></i>
                </button>
                <button
                  onClick={() => setSelectedMeditation(null)}
                  className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <i className="ri-list-check text-xl text-gray-700"></i>
                </button>
              </div>

              {progress === 100 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <i className="ri-checkbox-circle-fill text-green-500 text-2xl mb-2"></i>
                  <p className="text-green-800 font-medium">Meditation complete! Well done.</p>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-sm text-gray-900 mb-2">Meditation Tips:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Find a quiet, comfortable space</li>
                <li>• Sit or lie down in a relaxed position</li>
                <li>• Use headphones for better experience</li>
                <li>• Let thoughts come and go without judgment</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </CustomModal>
  );
};

export default GuidedMeditationModal;
