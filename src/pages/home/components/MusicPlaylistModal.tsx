import { useState } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface MusicPlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const playlists = [
  {
    id: 1,
    title: 'Peaceful Piano',
    tracks: 24,
    duration: '1h 45m',
    description: 'Gentle piano melodies for relaxation',
    image: 'https://readdy.ai/api/search-image?query=elegant%20grand%20piano%20in%20peaceful%20minimalist%20room%20with%20soft%20natural%20lighting%20and%20calming%20atmosphere%20perfect%20for%20relaxation%20music&width=300&height=300&seq=music1&orientation=squarish',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 2,
    title: 'Nature Sounds',
    tracks: 18,
    duration: '2h 10m',
    description: 'Rain, ocean waves, and forest ambience',
    image: 'https://readdy.ai/api/search-image?query=serene%20natural%20landscape%20with%20flowing%20water%20lush%20greenery%20and%20peaceful%20forest%20atmosphere%20representing%20calming%20nature%20sounds&width=300&height=300&seq=music2&orientation=squarish',
    color: 'from-green-400 to-green-600',
  },
  {
    id: 3,
    title: 'Ambient Meditation',
    tracks: 15,
    duration: '1h 30m',
    description: 'Ethereal soundscapes for deep relaxation',
    image: 'https://readdy.ai/api/search-image?query=mystical%20ethereal%20meditation%20space%20with%20soft%20glowing%20lights%20and%20peaceful%20zen%20atmosphere%20for%20ambient%20meditation%20music&width=300&height=300&seq=music3&orientation=squarish',
    color: 'from-purple-400 to-purple-600',
  },
  {
    id: 4,
    title: 'Acoustic Calm',
    tracks: 20,
    duration: '1h 55m',
    description: 'Soothing acoustic guitar and strings',
    image: 'https://readdy.ai/api/search-image?query=beautiful%20acoustic%20guitar%20in%20warm%20cozy%20setting%20with%20soft%20lighting%20creating%20peaceful%20calming%20atmosphere%20for%20relaxation&width=300&height=300&seq=music4&orientation=squarish',
    color: 'from-orange-400 to-orange-600',
  },
];

const MusicPlaylistModal = ({ isOpen, onClose }: MusicPlaylistModalProps) => {
  const [selectedPlaylist, setSelectedPlaylist] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSelectPlaylist = (id: number) => {
    setSelectedPlaylist(id);
    setIsPlaying(false);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const selectedPlaylistData = playlists.find(p => p.id === selectedPlaylist);

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} title="Calming Music Playlist">
      <div className="p-6">
        {selectedPlaylist === null ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">
              Choose a playlist to help you relax and unwind
            </p>
            {playlists.map((playlist) => (
              <button
                key={playlist.id}
                onClick={() => handleSelectPlaylist(playlist.id)}
                className="w-full bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-pink-300 hover:shadow-md transition-all text-left"
              >
                <div className="flex gap-4 p-4">
                  <div className="w-20 h-20 flex-shrink-0 relative">
                    <img
                      src={playlist.image}
                      alt={playlist.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${playlist.color} opacity-20 rounded-lg`}></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{playlist.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{playlist.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <i className="ri-music-2-line"></i>
                        {playlist.tracks} tracks
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="ri-time-line"></i>
                        {playlist.duration}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            {/* Now Playing */}
            <div className="mb-6">
              <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                <img
                  src={selectedPlaylistData?.image}
                  alt={selectedPlaylistData?.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedPlaylistData?.color} opacity-40`}></div>
                {isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex gap-2">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-white rounded-full animate-pulse"
                          style={{
                            height: '40px',
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: '0.8s',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {selectedPlaylistData?.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedPlaylistData?.description}
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                <span className="flex items-center gap-1">
                  <i className="ri-music-2-line"></i>
                  {selectedPlaylistData?.tracks} tracks
                </span>
                <span className="flex items-center gap-1">
                  <i className="ri-time-line"></i>
                  {selectedPlaylistData?.duration}
                </span>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <i className="ri-skip-back-fill text-xl text-gray-700"></i>
                </button>
                <button
                  onClick={handlePlayPause}
                  className="w-16 h-16 flex items-center justify-center bg-pink-500 rounded-full hover:bg-pink-600 transition-colors shadow-lg"
                >
                  <i className={`${isPlaying ? 'ri-pause-fill' : 'ri-play-fill'} text-2xl text-white`}></i>
                </button>
                <button
                  className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <i className="ri-skip-forward-fill text-xl text-gray-700"></i>
                </button>
              </div>

              <div className="flex items-center justify-center gap-6 mb-6">
                <button className="text-gray-600 hover:text-pink-500 transition-colors">
                  <i className="ri-shuffle-line text-xl"></i>
                </button>
                <button className="text-gray-600 hover:text-pink-500 transition-colors">
                  <i className="ri-repeat-line text-xl"></i>
                </button>
                <button className="text-gray-600 hover:text-pink-500 transition-colors">
                  <i className="ri-heart-line text-xl"></i>
                </button>
                <button
                  onClick={() => setSelectedPlaylist(null)}
                  className="text-gray-600 hover:text-pink-500 transition-colors"
                >
                  <i className="ri-list-check text-xl"></i>
                </button>
              </div>

              {isPlaying && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <p className="text-green-800 text-sm">
                    <i className="ri-music-2-fill mr-2"></i>
                    Now playing... Take a moment to relax and breathe.
                  </p>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-sm text-gray-900 mb-2">Music Benefits:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Reduces stress and anxiety</li>
                <li>• Improves focus and concentration</li>
                <li>• Promotes better sleep quality</li>
                <li>• Enhances mood and emotional well-being</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </CustomModal>
  );
};

export default MusicPlaylistModal;
