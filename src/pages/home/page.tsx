import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import { moods } from '../../mocks/moods';
import { feedPosts } from '../../mocks/feedPosts';
import AddMoodModal from './components/AddMoodModal';
import SearchModal from './components/SearchModal';
import MoodDetailModal from './components/MoodDetailModal';
import PostDetailModal from './components/PostDetailModal';
import AddKinModal from './components/AddKinModal';
import FullscreenImageModal from './components/FullscreenImageModal';
import BookAppointmentModal from './components/BookAppointmentModal';
import EventRegistrationModal from './components/EventRegistrationModal';
import ShareKinsModal from './components/ShareKinsModal';
import InsightCard from '../../components/feature/InsightCard';
import { insightsMockData } from '../../mocks/insights';
import CustomConfirm from '../../components/base/CustomConfirm';
import Toast from '../../components/base/Toast';
import BreathingExerciseModal from './components/BreathingExerciseModal';
import GuidedMeditationModal from './components/GuidedMeditationModal';
import WalkReminderModal from './components/WalkReminderModal';
import MusicPlaylistModal from './components/MusicPlaylistModal';
import GroundingExerciseModal from './components/GroundingExerciseModal';
import { useRealtimeSubscriptions } from '../../hooks/useRealtimeSubscriptions';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

const HomePage = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState<{ [key: number]: number }>({});
  const [showAddMoodModal, setShowAddMoodModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showMoodDetail, setShowMoodDetail] = useState(false);
  const [selectedMood, setSelectedMood] = useState<any>(null);
  const [likedPosts, setLikedPosts] = useState<{ [key: number]: boolean }>({});
  const [likeCounts, setLikeCounts] = useState<{ [key: number]: number }>({});
  const [userMood, setUserMood] = useState<{ emoji: string; mood: string; caption: string; color: string } | null>(null);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showAddKinModal, setShowAddKinModal] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState<any>(null);
  const [showFullscreenImage, setShowFullscreenImage] = useState(false);
  const [fullscreenImages, setFullscreenImages] = useState<string[]>([]);
  const [fullscreenImageIndex, setFullscreenImageIndex] = useState(0);
  const [showBookAppointment, setShowBookAppointment] = useState(false);
  const [selectedHCP, setSelectedHCP] = useState<any>(null);
  const [showEventRegistration, setShowEventRegistration] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [kinRequests, setKinRequests] = useState<{ [key: string]: { status: 'pending' | 'none'; timestamp: number } }>({});
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<any>(null);
  const [repostCounts, setRepostCounts] = useState<{ [key: number]: number }>({});
  const [shareCounts, setShareCounts] = useState<{ [key: number]: number }>({});
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedSharePost, setSelectedSharePost] = useState<any>(null);
  const [showShareKinsModal, setShowShareKinsModal] = useState(false);
  const [repostedPosts, setRepostedPosts] = useState<{ [key: number]: boolean }>({});
  const [showKinRequestConfirm, setShowKinRequestConfirm] = useState(false);
  const [pendingKinCancel, setPendingKinCancel] = useState<string | null>(null);
  const [showWithdrawConfirm, setShowWithdrawConfirm] = useState<any>(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showBookAppointmentModal, setShowBookAppointmentModal] = useState(false);
  const [showEventRegistrationModal, setShowEventRegistrationModal] = useState(false);
  const [showBreathingModal, setShowBreathingModal] = useState(false);
  const [showMeditationModal, setShowMeditationModal] = useState(false);
  const [showWalkModal, setShowWalkModal] = useState(false);
  const [showMusicModal, setShowMusicModal] = useState(false);
  const [showGroundingModal, setShowGroundingModal] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [posts, setPosts] = useState(feedPosts);

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    getUser();
  }, []);

  // Setup realtime subscriptions
  useRealtimeSubscriptions(userId, {
    onNewPost: (post) => {
      console.log('New post received:', post);
      // Add new post to the top of the feed
      setPosts(prev => [post, ...prev]);
      
      // Show toast notification
      setSuccessMessage('New post from your kins!');
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    },
    onPostUpdate: (post) => {
      console.log('Post updated:', post);
      // Update existing post
      setPosts(prev => prev.map(p => p.id === post.id ? { ...p, ...post } : p));
    },
    onNewComment: (comment) => {
      console.log('New comment received:', comment);
      // Update comment count for the post
      setPosts(prev => prev.map(p => 
        p.id === comment.post_id 
          ? { ...p, comments: (p.comments || 0) + 1 }
          : p
      ));
    },
    onKinUpdate: (kin) => {
      console.log('Kin status updated:', kin);
      // Update kin request status
      if (kin.status === 'accepted') {
        setSuccessMessage(`${kin.kin_user_id} accepted your kin request!`);
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 3000);
      }
    }
  });

  const feedInsights = [
    insightsMockData[0], // Sunday Evening Anxiety Pattern
    insightsMockData[2], // Sleep Quality Impacts Your Mood
    insightsMockData[6]  // Community Insight: Meditation Benefits
  ];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>, postId: number, totalImages: number) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.offsetWidth;
    const index = Math.round(scrollLeft / width);
    setCurrentImageIndex((prev) => ({ ...prev, [postId]: index }));
  };

  const handleLike = (postId: number, currentLikes: number) => {
    const isLiked = likedPosts[postId];
    setLikedPosts((prev) => ({ ...prev, [postId]: !isLiked }));
    setLikeCounts((prev) => ({ 
      ...prev, 
      [postId]: isLiked ? (prev[postId] || currentLikes) - 1 : (prev[postId] || currentLikes) + 1 
    }));
  };

  const handleRepost = (postId: number, currentReposts: number) => {
    if (repostedPosts[postId]) return;
    
    setRepostCounts((prev) => ({
      ...prev,
      [postId]: (prev[postId] || currentReposts) + 1
    }));
    setRepostedPosts((prev) => ({
      ...prev,
      [postId]: true
    }));
  };

  const handleCTAClick = (ctaText: string, post: any) => {
    if (ctaText === 'View Profile' || ctaText === 'Learn More') {
      navigate('/hcp-profile', { state: { activeTab: 'Profile Info' } });
    } else if (ctaText === 'View Services' || ctaText === 'Discover Services') {
      navigate('/hcp-profile', { state: { activeTab: 'Services' } });
    } else if (ctaText === 'Inquire Now' || ctaText === 'Contact Us') {
      setPendingNavigation({
        path: '/chat',
        state: { 
          conversation: {
            name: post.hospitalName || post.author,
            avatar: post.authorImage,
            isHCP: true
          },
          startNewConversation: true,
          campaignImage: post.images?.[0],
          campaignCaption: post.content,
          taggedCampaign: post.hospitalName || post.author,
          campaignData: {
            title: post.hospitalName || post.author,
            caption: post.content,
            image: post.images?.[0],
            type: 'campaign'
          }
        }
      });
      setShowWarningModal(true);
    } else if (ctaText === 'Book Appointment') {
      setSelectedHCP({
        name: post.hospitalName || post.author,
        image: post.authorImage,
        specialty: 'Healthcare Provider',
        campaignImage: post.images?.[0],
        campaignCaption: post.content
      });
      setShowBookAppointment(true);
    } else if (ctaText === 'Register Free' || ctaText === 'Register Now') {
      setSelectedEvent({
        name: post.hospitalName || post.author,
        image: post.images?.[0] || post.authorImage,
        caption: post.content
      });
      setShowEventRegistration(true);
    } else {
      navigate('/hcp-profile');
    }
  };

  const handleMoodClick = (mood: any) => {
    const moodData = {
      id: mood.id,
      userName: mood.name,
      userAvatar: mood.image,
      mood: mood.mood,
      emoji: mood.emoji,
      caption: mood.caption || "Feeling this way today",
      timestamp: "2 hours ago",
      intensity: 3,
      contextTags: ["Family/relationships", "Sleep quality"]
    };
    setSelectedMood(moodData);
    setShowMoodDetail(true);
  };

  const handleUserMoodClick = () => {
    if (userMood) {
      const moodData = {
        id: 0,
        userName: "You",
        userAvatar: "https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish",
        mood: userMood.mood,
        emoji: userMood.emoji,
        caption: userMood.caption,
        timestamp: "Just now",
        intensity: userMood.intensity || 3,
        contextTags: userMood.contextTags || []
      };
      setSelectedMood(moodData);
      setShowMoodDetail(true);
    } else {
      setShowAddMoodModal(true);
    }
  };

  const handleMoodAdded = (mood: { emoji: string; mood: string; caption: string; color: string; intensity?: number; contextTags?: string[] }) => {
    setUserMood(mood);
  };

  const handleUnpublishMood = () => {
    setUserMood(null);
    setShowMoodDetail(false);
  };

  const handlePostClick = (post: any) => {
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleAddKinClick = (author: string, authorImage: string) => {
    const requestKey = author;
    const existingRequest = kinRequests[requestKey];
    
    if (existingRequest?.status === 'pending') {
      // Show withdrawal confirmation
      setShowWithdrawConfirm({ name: author, image: authorImage });
      return;
    }
    
    setSelectedAuthor({ name: author, image: authorImage });
    setShowAddKinModal(true);
  };

  const handleKinRequestSent = (authorName: string) => {
    setKinRequests(prev => ({
      ...prev,
      [authorName]: { status: 'pending', timestamp: Date.now() }
    }));
    setShowAddKinModal(false);
    
    // Show success feedback
    setSuccessMessage(`Connection request sent to ${authorName}!`);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const confirmWithdrawRequest = () => {
    if (showWithdrawConfirm) {
      setKinRequests(prev => ({
        ...prev,
        [showWithdrawConfirm.name]: { status: 'none', timestamp: 0 }
      }));
      
      // Show success feedback
      setSuccessMessage(`Request to ${showWithdrawConfirm.name} withdrawn`);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    }
    setShowWithdrawConfirm(null);
  };

  const confirmCancelPendingRequest = () => {
    if (pendingKinCancel) {
      setKinRequests(prev => ({
        ...prev,
        [pendingKinCancel]: { status: 'none', timestamp: 0 }
      }));
      
      // Show success feedback
      setSuccessMessage(`Request to ${pendingKinCancel} withdrawn`);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    }
    setPendingKinCancel(null);
    setShowKinRequestConfirm(false);
  };

  const handleCancelKinRequest = (authorName: string) => {
    setKinRequests(prev => ({
      ...prev,
      [authorName]: { status: 'none', timestamp: 0 }
    }));
  };

  const handleImageClick = (images: string[], index: number) => {
    setFullscreenImages(images);
    setFullscreenImageIndex(index);
    setShowFullscreenImage(true);
  };

  const handleSharePost = (post: any) => {
    setSelectedSharePost(post);
    setShowShareModal(true);
    setShareCounts((prev) => ({
      ...prev,
      [post.id]: (prev[post.id] || post.shares) + 1
    }));
  };

  const handleShareWithKins = (post: any) => {
    setSelectedSharePost(post);
    setShowShareKinsModal(true);
  };

  const getLikedByText = (post: any) => {
    if (!post.likedBy) return null;
    
    const likedKins = post.likedKins || [];
    if (likedKins.length === 0) return null;
    
    if (likedKins.length === 1) {
      return `${likedKins[0]} liked this`;
    } else if (likedKins.length === 2) {
      return `${likedKins[0]} and ${likedKins[1]} liked this`;
    } else {
      return `${likedKins[0]} and ${likedKins.length - 1} others liked this`;
    }
  };

  const getKinRequestStatus = (authorName: string) => {
    const request = kinRequests[authorName];
    if (!request) return 'none';
    
    const daysPassed = (Date.now() - request.timestamp) / (1000 * 60 * 60 * 24);
    if (daysPassed >= 7) {
      return 'none';
    }
    
    return request.status;
  };

  const getMoodColor = (mood: string) => {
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
      'Overwhelmed': '#4B5563',
      'Meh': '#D4C5A9'
    };
    return colors[mood] || '#9CA3AF';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      <TopHeader onSearchClick={() => setShowSearchModal(true)} />

      {/* Moods Section */}
      <div 
        className="fixed top-11 left-0 right-0 bg-white z-40 px-2 pt-3 pb-3"
        style={{ borderBottom: '1px solid #F3F5F7' }}
      >
        <div className="flex items-start gap-4 overflow-x-auto pb-1 no-scrollbar">
          <div className="flex-shrink-0">
            <button 
              className="flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-transform"
              onClick={handleUserMoodClick}
            >
              <div className="relative w-14 h-14">
                <div 
                  className="w-14 h-14 rounded-full overflow-hidden" 
                  style={{ 
                    border: userMood ? `2px solid ${getMoodColor(userMood.mood)}` : '2px solid #E0E0E0' 
                  }}
                >
                  <img
                    alt="You"
                    className="w-full h-full object-cover"
                    src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish"
                  />
                </div>
                {userMood ? (
                  <div 
                    className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
                    style={{ backgroundColor: getMoodColor(userMood.mood) }}
                  >
                    <span className="text-xs leading-none">{userMood.emoji}</span>
                  </div>
                ) : (
                  <div 
                    className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white"
                    style={{ backgroundColor: '#FF1493' }}
                  >
                    <i className="ri-add-line text-white text-xs leading-none"></i>
                  </div>
                )}
              </div>
              <p className="text-xs whitespace-nowrap" style={{ color: userMood ? getMoodColor(userMood.mood) : '#9CA3AF' }}>You</p>
            </button>
          </div>

          {moods.map((mood) => (
            <div key={mood.id} className="flex-shrink-0">
              <button 
                className="flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                onClick={() => handleMoodClick(mood)}
              >
                <div className="relative w-14 h-14">
                  <div className="w-14 h-14 rounded-full overflow-hidden" style={{ border: `2px solid ${getMoodColor(mood.mood)}` }}>
                    <img alt={mood.name} className="w-full h-full object-cover" src={mood.image} />
                  </div>
                  <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full flex items-center justify-center bg-white border-2" style={{ borderColor: getMoodColor(mood.mood) }}>
                    <span className="text-xs leading-none">{mood.emoji}</span>
                  </div>
                </div>
                <p className="text-xs whitespace-nowrap" style={{ color: getMoodColor(mood.mood) }}>{mood.name}</p>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Feed Section */}
      <div className="pt-40 px-2">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white overflow-hidden mb-4 rounded-2xl"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
          >
            {/* Post Header */}
            <div className="flex items-start gap-2.5 p-3 px-4">
              <img
                alt={post.author}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                src={post.authorImage}
              />
              <div className="flex-1 min-w-0">
                {post.isSponsored && post.hospitalName ? (
                  <>
                    <h3 className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{post.hospitalName}</h3>
                    <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>
                      {post.representativeName}
                      {post.specialization && <span> • {post.specialization}</span>}
                    </p>
                  </>
                ) : post.isSponsored && post.specialization ? (
                  <>
                    <h3 className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{post.author}</h3>
                    <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>{post.specialization}</p>
                  </>
                ) : (
                  <>
                    <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{post.author}</h3>
                    {!post.isSponsored && <p className="text-xs" style={{ color: '#9CA3AF' }}>{post.time}</p>}
                  </>
                )}
              </div>
              {!post.isSponsored && (
                <>
                  {getKinRequestStatus(post.author) === 'pending' ? (
                    <button
                      onClick={() => {
                        setPendingKinCancel(post.author);
                        setShowKinRequestConfirm(true);
                      }}
                      className="text-[0.625rem] font-medium px-2 py-0.5 rounded-full cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F3F4F6', color: '#9CA3AF' }}
                    >
                      Pending
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddKinClick(post.author, post.authorImage)}
                      className="text-[0.625rem] font-medium px-2 py-0.5 rounded-full cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                      style={{ backgroundColor: '#FFF0F8', color: '#FF1493' }}
                    >
                      Add Kin
                    </button>
                  )}
                </>
              )}
              {post.isSponsored && (
                <div 
                  className="px-2 py-1 rounded-full text-[0.625rem] font-semibold flex-shrink-0"
                  style={{ backgroundColor: '#E0F2FE', color: '#003F7F' }}
                >
                  Verified
                </div>
              )}
            </div>

            {/* Post Images */}
            {post.images && post.images.length > 0 && (
              <div className="relative">
                {post.images.length > 1 && (
                  <div 
                    className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium text-white z-10"
                    style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                  >
                    {(currentImageIndex[post.id] || 0) + 1}/{post.images.length}
                  </div>
                )}
                <div
                  className="overflow-x-auto flex snap-x snap-mandatory cursor-pointer no-scrollbar"
                  onScroll={(e) => handleScroll(e, post.id, post.images.length)}
                  onClick={() => handlePostClick(post)}
                >
                  {post.images.map((image, idx) => (
                    <div key={idx} className="w-full flex-shrink-0 snap-start snap-always">
                      <div className="w-full h-56">
                        <img alt={`Post ${idx + 1}`} className="w-full h-full object-cover object-top" src={image} />
                      </div>
                    </div>
                  ))}
                </div>
                {post.images.length > 1 && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {post.images.map((_, idx) => (
                      <div
                        key={idx}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ 
                          backgroundColor: (currentImageIndex[post.id] || 0) === idx ? '#FF1493' : 'rgba(255,255,255,0.5)' 
                        }}
                      ></div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Post Content */}
            <div className="px-4 py-2">
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{post.content}</p>
              {post.ctaText && (
                <button 
                  onClick={() => handleCTAClick(post.ctaText, post)}
                  className="mt-2.5 px-4 py-2 rounded-full text-xs font-semibold text-white cursor-pointer whitespace-nowrap active:scale-95 transition-transform"
                  style={{ backgroundColor: '#003F7F' }}
                >
                  {post.ctaText}
                </button>
              )}
            </div>

            {/* Post Actions */}
            <div className="px-4 pb-2 flex items-center gap-1">
              <button 
                className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                onClick={() => handleLike(post.id, post.likes)}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  <i 
                    className={`${likedPosts[post.id] || post.isLiked ? 'ri-heart-fill' : 'ri-heart-line'} text-lg`}
                    style={{ color: likedPosts[post.id] || post.isLiked ? '#EF4444' : '#6B7280' }}
                  ></i>
                </div>
                <span className="text-xs" style={{ color: '#9CA3AF' }}>
                  {likeCounts[post.id] !== undefined ? likeCounts[post.id] : post.likes}
                </span>
              </button>
              <button 
                className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                onClick={() => handlePostClick(post)}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  <i className="ri-chat-3-line text-lg" style={{ color: '#6B7280' }}></i>
                </div>
                <span className="text-xs" style={{ color: '#9CA3AF' }}>{post.comments}</span>
              </button>
              <div className="flex-1"></div>
              {!post.isSponsored && post.allowRepost && (
                <button 
                  className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                  onClick={() => handleRepost(post.id, post.reposts || 0)}
                  disabled={repostedPosts[post.id]}
                >
                  <div className="w-7 h-7 flex items-center justify-center">
                    <i 
                      className="ri-repeat-line text-lg" 
                      style={{ color: repostedPosts[post.id] ? '#D1D5DB' : '#6B7280' }}
                    ></i>
                  </div>
                  <span className="text-xs" style={{ color: '#9CA3AF' }}>
                    {repostCounts[post.id] !== undefined ? repostCounts[post.id] : (post.reposts || 0)}
                  </span>
                </button>
              )}
              {!post.isSponsored && !post.allowRepost && (
                <button className="flex items-center gap-1 opacity-40 cursor-not-allowed">
                  <div className="w-7 h-7 flex items-center justify-center">
                    <i className="ri-repeat-line text-lg" style={{ color: '#D1D5DB' }}></i>
                  </div>
                </button>
              )}
              <button 
                className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                onClick={() => handleSharePost(post)}
              >
                <div className="w-7 h-7 flex items-center justify-center">
                  <i className="ri-share-line text-lg" style={{ color: '#6B7280' }}></i>
                </div>
                <span className="text-xs" style={{ color: '#9CA3AF' }}>
                  {shareCounts[post.id] !== undefined ? shareCounts[post.id] : post.shares}
                </span>
              </button>
            </div>

            {/* Liked By */}
            {getLikedByText(post) && (
              <div className="px-4 pb-2">
                <p className="text-xs" style={{ color: '#FFB3D9' }}>{getLikedByText(post)}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <BottomNavigation />

      {/* Modals */}
      {showAddMoodModal && (
        <AddMoodModal 
          isOpen={showAddMoodModal}
          onClose={() => setShowAddMoodModal(false)}
          onMoodAdded={handleMoodAdded}
        />
      )}

      {showSearchModal && (
        <SearchModal onClose={() => setShowSearchModal(false)} />
      )}

      {showMoodDetail && selectedMood && (
        <MoodDetailModal
          isOpen={showMoodDetail}
          onClose={() => setShowMoodDetail(false)}
          mood={selectedMood}
          isOwnMood={selectedMood.userName === "You"}
          onDelete={handleUnpublishMood}
        />
      )}

      {showPostDetail && selectedPost && (
        <PostDetailModal
          post={selectedPost}
          onClose={() => setShowPostDetail(false)}
          onImageClick={handleImageClick}
        />
      )}

      {showAddKinModal && selectedAuthor && (
        <AddKinModal
          author={selectedAuthor}
          onClose={() => setShowAddKinModal(false)}
          onRequestSent={() => handleKinRequestSent(selectedAuthor.name)}
        />
      )}

      {showFullscreenImage && (
        <FullscreenImageModal
          images={fullscreenImages}
          initialIndex={fullscreenImageIndex}
          onClose={() => setShowFullscreenImage(false)}
        />
      )}

      {showBookAppointment && selectedHCP && (
        <BookAppointmentModal
          hcp={selectedHCP}
          campaignImage={selectedHCP.campaignImage}
          campaignCaption={selectedHCP.campaignCaption}
          onClose={() => setShowBookAppointment(false)}
        />
      )}

      {showEventRegistration && selectedEvent && (
        <EventRegistrationModal
          event={selectedEvent}
          onClose={() => setShowEventRegistration(false)}
        />
      )}

      {/* Share Modal */}
      {showShareModal && selectedSharePost && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowShareModal(false)}
          ></div>
          <div 
            className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-4"
          >
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-base font-bold mb-4" style={{ color: '#1F2937' }}>Share Post</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowShareModal(false);
                  handleShareWithKins(selectedSharePost);
                }}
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
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                  setShowShareModal(false);
                }}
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
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: selectedSharePost.author,
                      text: selectedSharePost.content,
                      url: window.location.href
                    });
                  }
                  setShowShareModal(false);
                }}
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
      {showShareKinsModal && selectedSharePost && (
        <ShareKinsModal
          post={selectedSharePost}
          onClose={() => setShowShareKinsModal(false)}
        />
      )}

      {/* Kin Request Withdrawal Confirmation Modal - Using CustomConfirm */}
      {showWithdrawConfirm && (
        <CustomConfirm
          isOpen={!!showWithdrawConfirm}
          onClose={() => setShowWithdrawConfirm(null)}
          onConfirm={confirmWithdrawRequest}
          title="Withdraw Request?"
          message={`Are you sure you want to withdraw your kin request to ${showWithdrawConfirm.name}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {/* Pending Kin Request Withdrawal Confirmation Modal */}
      {showKinRequestConfirm && pendingKinCancel && (
        <CustomConfirm
          isOpen={showKinRequestConfirm}
          onClose={() => {
            setShowKinRequestConfirm(false);
            setPendingKinCancel(null);
          }}
          onConfirm={confirmCancelPendingRequest}
          title="Withdraw Request?"
          message={`Are you sure you want to withdraw your kin request to ${pendingKinCancel}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <Toast
          message={successMessage}
          type="success"
          onClose={() => setShowSuccessToast(false)}
        />
      )}

      {/* Health Warning Modal */}
      {showWarningModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
              style={{ backgroundColor: '#FEF3C7' }}
            >
              <i className="ri-shield-line text-3xl" style={{ color: '#F59E0B' }}></i>
            </div>
            <h3 className="text-base font-bold text-center mb-2" style={{ color: '#003F7F' }}>Important Notice</h3>
            <p className="text-sm text-center leading-relaxed mb-4" style={{ color: '#666666' }}>
              Please do not share health records or sensitive medical information through this app. 
              All such exchanges should be done in-person at the hospital or clinic for your safety and privacy.
            </p>
            <button 
              onClick={() => {
                setShowWarningModal(false);
                if (pendingNavigation) {
                  navigate(pendingNavigation.path, { state: pendingNavigation.state });
                  setPendingNavigation(null);
                }
              }}
              className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#FF1493' }}
            >
              I Understand
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
