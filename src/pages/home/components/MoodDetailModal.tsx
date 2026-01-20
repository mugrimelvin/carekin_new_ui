import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface MoodDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDelete?: () => void; // ADD THIS
  mood: {
    id: string;
    userName: string;
    userAvatar: string;
    mood: string;
    emoji: string;
    caption: string;
    timestamp: string;
    intensity: number;
    contextTags: string[];
  };
  isOwnMood: boolean;
}

const MoodDetailModal: React.FC<MoodDetailModalProps> = ({
  isOpen,
  onClose,
  onDelete,
  mood,
  isOwnMood,
}) => {
  const navigate = useNavigate();
  const [showTalkModal, setShowTalkModal] = useState(false);
  const [showCopingModal, setShowCopingModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  if (!isOpen) return null;

  const getMoodColor = (moodName: string) => {
    const colors: { [key: string]: string } = {
      'Happy': '#FFD700',
      'Grateful': '#10B981',
      'Hopeful': '#F59E0B',
      'Neutral': '#D4C5A9',
      'Worried': '#E6C35C',
      'Anxious': '#9333EA',
      'Sad': '#3B82F6',
      'Frustrated': '#FF6347',
      'Angry': '#DC2626',
      'Overwhelmed': '#4B5563'
    };
    return colors[moodName] || '#6B7280';
  };

  const getMoodBgColor = (moodName: string) => {
    const bgColors: { [key: string]: string } = {
      'Happy': '#FEF3C7',
      'Grateful': '#D1FAE5',
      'Hopeful': '#FEF3C7',
      'Neutral': '#F5F5DC',
      'Worried': '#FEF3C7',
      'Anxious': '#EDE9FE',
      'Sad': '#DBEAFE',
      'Frustrated': '#FFEBE5',
      'Angry': '#FEE2E2',
      'Overwhelmed': '#E5E7EB'
    };
    return bgColors[moodName] || '#F3F4F6';
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          {/* Compact Horizontal Layout */}
          <div className="p-6">
            <div className="flex gap-4 mb-4">
              {/* Left: Profile and Mood Info */}
              <div className="flex-shrink-0">
                <div className="relative">
                  {/* Profile photo with mood-colored ring */}
                  <div 
                    className="w-16 h-16 rounded-full p-0.5"
                    style={{ backgroundColor: getMoodColor(mood.mood) }}
                  >
                    <img
                      src={mood.userAvatar}
                      alt={mood.userName}
                      className="w-full h-full rounded-full object-cover border-2 border-white"
                    />
                  </div>
                  {/* Emoji badge overlay with colored ring */}
                  <div 
                    className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md"
                  >
                    {/* Colored ring */}
                    <div 
                      className="absolute inset-0 rounded-full"
                      style={{ 
                        border: `2px solid ${getMoodColor(mood.mood)}`,
                        backgroundColor: 'white'
                      }}
                    ></div>
                    {/* Emoji */}
                    <span className="text-base relative z-10">{mood.emoji}</span>
                  </div>
                </div>
                <div className="mt-3 text-center max-w-[80px]">
                  <p className="font-semibold text-sm text-gray-900 truncate">{mood.userName}</p>
                </div>
              </div>

              {/* Right: Caption Speech Bubble */}
              <div className="flex-1 flex flex-col">
                <div className="relative bg-gray-100 rounded-2xl rounded-tl-sm p-4 pb-8">
                  <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                  
                  {/* Close Button - Top Right */}
                  <button
                    onClick={onClose}
                    className="absolute -top-2 -right-2 w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors cursor-pointer z-10"
                  >
                    <i className="ri-close-line text-base text-gray-600"></i>
                  </button>

                  {/* Mood status text */}
                  <div className="pr-6">
                    <p className="text-xs font-medium mb-2">
                      {isOwnMood ? (
                        <>
                          <span className="text-gray-900">You're </span>
                          <span style={{ color: getMoodColor(mood.mood) }}>{mood.mood}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-gray-900">{mood.userName}'s </span>
                          <span style={{ color: getMoodColor(mood.mood) }}>{mood.mood}</span>
                        </>
                      )}
                    </p>

                    <p className="text-sm text-gray-800 leading-relaxed">{mood.caption}</p>
                  </div>
                  
                  {/* Delete Button - Bottom Right aligned with text */}
                  {isOwnMood && (
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="absolute bottom-3 right-3 w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <i className="ri-delete-bin-line text-sm text-red-500"></i>
                    </button>
                  )}
                </div>
                
                {/* Intensity Slider and Timestamp Row */}
                <div className="flex items-center justify-between gap-4 px-1 mt-2">
                  {/* Intensity Slider - Left */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Intensity:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`rounded-full transition-all ${
                            level <= mood.intensity
                              ? 'w-2 h-2'
                              : 'w-1.5 h-1.5'
                          }`}
                          style={{
                            backgroundColor: level <= mood.intensity
                              ? level <= 2
                                ? '#93C5FD'
                                : level <= 3
                                ? '#60A5FA'
                                : level <= 4
                                ? '#FB923C'
                                : '#EF4444'
                              : '#E5E7EB'
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Timestamp - Right */}
                  <p className="text-xs text-gray-500">{mood.timestamp}</p>
                </div>
              </div>
            </div>

            {/* CONTEXT TAGS - Moved right after the main content */}
            {/* This should show for ALL moods (both user and Kins) */}
            <div className="mb-4">
              <p className="text-xs font-medium text-gray-500 mb-2">Context Tags</p>
              <div className="flex flex-wrap gap-2">
                {mood.contextTags && mood.contextTags.length > 0 ? (
                  mood.contextTags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-full text-xs font-medium border"
                      style={{
                        backgroundColor: getMoodBgColor(mood.mood),
                        color: getMoodColor(mood.mood),
                        borderColor: getMoodColor(mood.mood) + '40'
                      }}
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-400 italic">No context tags added</span>
                )}
              </div>
            </div>

            {/* Quick Actions Section - ONLY for own mood */}
            {isOwnMood && (
              <div className="space-y-3">
                <button
                  onClick={() => setShowQuickActions(!showQuickActions)}
                  className="w-full text-white py-3 rounded-xl font-medium hover:bg-pink-600 transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                  style={{ backgroundColor: '#FF1493' }}
                >
                  <i className="ri-flashlight-line text-lg"></i>
                  <span>Quick Actions</span>
                  <i className={`ri-arrow-${showQuickActions ? 'up' : 'down'}-s-line text-lg`}></i>
                </button>

                {showQuickActions && (
                  <div className="grid grid-cols-2 gap-3 animate-fade-in">
                    {/* Journal Card */}
                    <button
                      onClick={() => navigate('/journal-entry', { state: { mood: { emoji: mood.emoji, name: mood.mood, intensity: mood.intensity } } })}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all active:scale-95 text-left cursor-pointer"
                    >
                      <div className="text-2xl mb-2">📝</div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Journal about this feeling</p>
                      <p className="text-xs text-gray-500">Write more about what you're experiencing</p>
                    </button>

                    {/* Talk Card */}
                    <button
                      onClick={() => setShowTalkModal(true)}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all active:scale-95 text-left cursor-pointer"
                    >
                      <div className="text-2xl mb-2">🗣️</div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Talk to someone</p>
                      <p className="text-xs text-gray-500">Connect with your support network</p>
                    </button>

                    {/* Coping Card */}
                    <button
                      onClick={() => setShowCopingModal(true)}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all active:scale-95 text-left cursor-pointer"
                    >
                      <div className="text-2xl mb-2">🧘</div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Try coping activities</p>
                      <p className="text-xs text-gray-500">Guided exercises to feel better</p>
                    </button>

                    {/* Trends Card */}
                    <button
                      onClick={() => navigate('/mytracker')}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all active:scale-95 text-left cursor-pointer"
                    >
                      <div className="text-2xl mb-2">📊</div>
                      <p className="text-sm font-medium text-gray-900 mb-1">View my mood trends</p>
                      <p className="text-xs text-gray-500">See your mood patterns over time</p>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* CTA for Other Kins' Moods */}
            {!isOwnMood && (
              <button 
                onClick={() => navigate('/chat', { 
                  state: { 
                    conversation: {
                      name: mood.userName,
                      avatar: mood.userAvatar,
                      isHCP: false
                    },
                    startNewConversation: true
                  }
                })}
                className="w-full text-white py-3 rounded-xl font-medium hover:bg-pink-600 transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                style={{ backgroundColor: '#FF1493' }}
              >
                Check up on {mood.userName}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Talk to Someone Modal */}
      {showTalkModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setShowTalkModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Talk to someone</h3>
              <button
                onClick={() => setShowTalkModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-lg text-gray-600"></i>
              </button>
            </div>

            {/* Support Groups */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Relevant Support Groups</h4>
              <button className="w-full bg-purple-50 border border-purple-200 rounded-xl p-4 text-left hover:bg-purple-100 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                    <i className="ri-group-line text-white text-lg"></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Anxiety Support Group</p>
                    <p className="text-xs text-gray-500">124 members • Active now</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Active Kins */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">Active Kins</h4>
              <div className="space-y-2">
                {[
                  { name: 'Sarah Johnson', avatar: 'https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20simple%20background%20friendly%20smile%20natural%20lighting%20headshot%20photo&width=100&height=100&seq=kin1&orientation=squarish', status: 'online' },
                  { name: 'Michael Chen', avatar: 'https://readdy.ai/api/search-image?query=professional%20man%20portrait%20simple%20background%20friendly%20smile%20natural%20lighting%20headshot%20photo&width=100&height=100&seq=kin2&orientation=squarish', status: 'online' },
                  { name: 'Emily Rodriguez', avatar: 'https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20simple%20background%20warm%20smile%20natural%20lighting%20headshot%20photo&width=100&height=100&seq=kin3&orientation=squarish', status: 'online' }
                ].map((kin, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={kin.avatar} alt={kin.name} className="w-10 h-10 rounded-full object-cover" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      </div>
                      <p className="font-medium text-sm text-gray-900">{kin.name}</p>
                    </div>
                    <button className="px-4 py-1.5 bg-pink-500 text-white text-xs font-medium rounded-full hover:bg-pink-600 transition-colors cursor-pointer whitespace-nowrap">
                      Message
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Coping Activities Modal */}
      {showCopingModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setShowCopingModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Coping Activities</h3>
              <button
                onClick={() => setShowCopingModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-lg text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-3">
              {[
                { icon: '🫁', title: '5-Minute Breathing Exercise', duration: '5 min', color: 'bg-blue-50 border-blue-200' },
                { icon: '🧘‍♀️', title: 'Guided Meditation', duration: '10 min', color: 'bg-purple-50 border-purple-200' },
                { icon: '🚶', title: 'Go for a short walk', duration: '15 min', color: 'bg-green-50 border-green-200' },
                { icon: '🎵', title: 'Calming Music Playlist', duration: '20 min', color: 'bg-pink-50 border-pink-200' },
                { icon: '🌿', title: 'Grounding Exercise', duration: '5 min', color: 'bg-teal-50 border-teal-200' }
              ].map((activity, index) => (
                <button
                  key={index}
                  className={`w-full ${activity.color} border rounded-xl p-4 text-left hover:shadow-md transition-all active:scale-95 cursor-pointer`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{activity.icon}</span>
                      <div>
                        <p className="font-medium text-sm text-gray-900">{activity.title}</p>
                        <p className="text-xs text-gray-500">{activity.duration}</p>
                      </div>
                    </div>
                    <i className="ri-arrow-right-line text-gray-400"></i>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={() => setShowDeleteConfirm(false)}>
          <div className="bg-white rounded-2xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-delete-bin-line text-2xl text-red-500"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Unpublish Mood Status?</h3>
              <p className="text-sm text-gray-600">This will remove your mood status from your Kins' view.</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (onDelete) onDelete(); // Call the delete function
                  setShowDeleteConfirm(false);
                  onClose();
                }}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                Unpublish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MoodDetailModal;