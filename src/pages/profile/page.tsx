import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../../components/feature/BottomNavigation';
import KinProfileModal from '../messages/components/KinProfileModal';
import EditPriceModal from './components/EditPriceModal';
import EditStockModal from './components/EditStockModal';
import EditPhotosModal from './components/EditPhotosModal';
import EditDetailsModal from './components/EditDetailsModal';
import BoostListingModal from './components/BoostListingModal';
import ReportUserModal from './components/ReportUserModal';
import RemoveKinModal from './components/RemoveKinModal';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Posts');
  const [showListingsMenu, setShowListingsMenu] = useState<number | null>(null);
  const [postsFilter, setPostsFilter] = useState<'all' | 'listings' | 'saved'>('all');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showDiscoverKins, setShowDiscoverKins] = useState(false);
  const [kinRequests, setKinRequests] = useState<{ [key: string]: 'none' | 'pending' }>({});
  const [showKinActions, setShowKinActions] = useState<number | null>(null);
  const [showPostDetail, setShowPostDetail] = useState<any>(null);
  const [showListingManage, setShowListingManage] = useState<any>(null);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [currentStatus, setCurrentStatus] = useState('Undergoing chemotherapy');
  const [listingStatuses, setListingStatuses] = useState<{ [key: number]: string }>({
    2: 'Active',
    4: 'Active'
  });
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // Modal states
  const [showEditPrice, setShowEditPrice] = useState(false);
  const [showEditStock, setShowEditStock] = useState(false);
  const [showEditPhotos, setShowEditPhotos] = useState(false);
  const [showEditDetails, setShowEditDetails] = useState(false);
  const [showBoostListing, setShowBoostListing] = useState(false);
  const [showReportUser, setShowReportUser] = useState(false);
  const [showRemoveKin, setShowRemoveKin] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);
  const [selectedKin, setSelectedKin] = useState<any>(null);
  
  // Add state for managing kins list
  const [myKinsList, setMyKinsList] = useState([
    { 
      id: 1, 
      name: 'Grace Mwangi', 
      status: 'Undergoing chemotherapy',
      mood: '💪',
      moodColor: '#FBBF24',
      mutualKins: 18,
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20smiling%20warmly%2C%20friendly%20face%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin1x&orientation=squarish'
    },
    { 
      id: 2, 
      name: 'John Ochieng', 
      status: 'Cancer survivor - 2 years',
      mood: '😊',
      moodColor: '#10B981',
      mutualKins: 12,
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20smiling%20confidently%2C%20friendly%20expression%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin2x&orientation=squarish'
    },
    { 
      id: 3, 
      name: 'Mary Wanjiru', 
      status: 'In remission',
      mood: '🙏',
      moodColor: '#9333EA',
      mutualKins: 25,
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20gentle%20smile%2C%20caring%20expression%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin3x&orientation=squarish'
    }
  ]);

  // Add mutual kins data for discovery
  const mutualKins = [
    { 
      id: 4, 
      name: 'Peter Kariuki', 
      connection: '15 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20warm%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin4x&orientation=squarish'
    },
    { 
      id: 5, 
      name: 'Faith Njeri', 
      connection: '22 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20bright%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin5x&orientation=squarish'
    },
    { 
      id: 6, 
      name: 'David Mutua', 
      connection: '10 mutual kins',
      image: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20friendly%20expression%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin6x&orientation=squarish'
    }
  ];

  const [postComments, setPostComments] = useState<{ [key: number]: any[] }>({
    1: [
      { id: 1, author: 'Grace Mwangi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20smiling%20warmly&width=200&height=200&seq=comm1&orientation=squarish', text: 'So proud of you! Keep going strong 💪', likes: 15, isLiked: false, time: '1h ago' },
      { id: 2, author: 'John Ochieng', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20friendly%20smile&width=200&height=200&seq=comm2&orientation=squarish', text: 'This community is truly amazing!', likes: 8, isLiked: false, time: '2h ago' },
      { id: 3, author: 'Mary Wanjiru', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20gentle%20expression&width=200&height=200&seq=comm3&orientation=squarish', text: 'Sending you love and positive energy! 💕', likes: 12, isLiked: false, time: '2h ago' }
    ],
    3: [
      { id: 4, author: 'David Kamau', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20confident&width=200&height=200&seq=comm4&orientation=squarish', text: 'Those look delicious! Can you share the recipe?', likes: 5, isLiked: false, time: '1 day ago' },
      { id: 5, author: 'Lucy Akinyi', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20bright%20smile&width=200&height=200&seq=comm5&orientation=squarish', text: 'Healthy eating is so important! 🥗', likes: 7, isLiked: false, time: '2 days ago' }
    ]
  });
  const [newComment, setNewComment] = useState('');
  const [profilePhoto, setProfilePhoto] = useState('https://readdy.ai/api/search-image?query=professional%20african%20woman%20portrait%20on%20clean%20white%20background%2C%20friendly%20smile%2C%20centered%20composition&width=200&height=200&seq=profile1&orientation=squarish');
  const [bannerPhoto, setBannerPhoto] = useState('https://readdy.ai/api/search-image?query=abstract%20soft%20pastel%20gradient%20background%20with%20gentle%20flowing%20shapes%2C%20calming%20colors%2C%20peaceful%20atmosphere%2C%20minimalist%20design&width=800&height=300&seq=coverx1&orientation=landscape');
  const [showKinProfileModal, setShowKinProfileModal] = useState(false);
  const [selectedKinProfile, setSelectedKinProfile] = useState<any>(null);
  const [kinRequestsReceived, setKinRequestsReceived] = useState([
    { id: 1, name: 'James Otieno', avatar: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20with%20confident%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin8x&orientation=squarish', mutualKins: 8 },
    { id: 2, name: 'Anne Wambui', avatar: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20with%20friendly%20smile%2C%20professional%20photo%2C%20clean%20background&width=200&height=200&seq=kin7x&orientation=squarish', mutualKins: 12 }
  ]);
  const [hasNewKinRequest, setHasNewKinRequest] = useState(true);
  const [hasNewPostActivity, setHasNewPostActivity] = useState(true);
  const [newActivityPostId, setNewActivityPostId] = useState(1);

  const statusOptions = [
    'Undergoing chemotherapy',
    'In remission',
    'Cancer-free',
    'Starting treatment',
    'In recovery',
    'Responding to treatment'
  ];

  const showToast = (message: string) => {
    setToastMessage(message);
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const myPosts = [
    {
      id: 1,
      type: 'post',
      content: 'Feeling grateful for all the support from this amazing community! 💕',
      image: 'https://readdy.ai/api/search-image?query=cancer%20survivor%20woman%20smiling%20outdoors%20in%20nature%2C%20hopeful%20expression%2C%20warm%20sunlight%2C%20inspiring%20moment&width=400&height=400&seq=post1x&orientation=squarish',
      timestamp: '2 hours ago',
      likes: 45,
      comments: 12,
      hasNewActivity: true
    },
    {
      id: 2,
      type: 'listing',
      name: 'Soft Chemotherapy Beanie',
      price: 800,
      status: 'Active',
      views: 45,
      saves: 12,
      messages: 8,
      sold: 3,
      image: 'https://readdy.ai/api/search-image?query=soft%20chemotherapy%20beanie%20cap%20on%20clean%20white%20background%2C%20product%20photography%2C%20comfortable%20fabric%2C%20centered%20composition&width=200&height=200&seq=chemo1e&orientation=squarish',
      timestamp: '1 day ago'
    },
    {
      id: 3,
      type: 'post',
      content: 'Trying out new healthy recipes today! 🥗',
      image: 'https://readdy.ai/api/search-image?query=healthy%20organic%20food%20bowl%20with%20vegetables%20and%20fruits%2C%20clean%20eating%2C%20nutritious%20meal%2C%20top%20view&width=400&height=400&seq=post2x&orientation=squarish',
      timestamp: '3 days ago',
      likes: 67,
      comments: 8
    },
    {
      id: 4,
      type: 'listing',
      name: 'Human-Hair Wig',
      price: 8500,
      status: 'Active',
      views: 89,
      saves: 23,
      messages: 15,
      sold: 1,
      image: 'https://static.readdy.ai/image/2f62eccadaad86b7f794eba0b7e682ec/ecd535fcbd7cf09ce4169ff34fb2fd95.jpeg',
      timestamp: '5 days ago'
    }
  ];

  const filteredPosts = postsFilter === 'all' ? myPosts : postsFilter === 'saved' ? myPosts.filter(p => p.type === 'post' && p.id % 2 === 0) : myPosts.filter(p => p.type === 'listing');

  const handleKinRequest = (kinName: string) => {
    if (kinRequests[kinName] === 'pending') {
      setKinRequests(prev => ({ ...prev, [kinName]: 'none' }));
    } else {
      setKinRequests(prev => ({ ...prev, [kinName]: 'pending' }));
    }
  };

  const handleDeletePost = (postId: number) => {
    showToast('Post deleted successfully');
    setShowPostDetail(null);
  };

  const handleMarkOutOfStock = (listingId: number) => {
    setListingStatuses(prev => ({ ...prev, [listingId]: 'Out of Stock' }));
    showToast('Listing marked as Out of Stock');
    setShowListingManage(null);
  };

  const handleDeleteListing = (listingId: number) => {
    showToast('Listing deleted successfully');
    setShowListingManage(null);
  };

  const handleCommentLike = (postId: number, commentId: number) => {
    setPostComments(prev => ({
      ...prev,
      [postId]: prev[postId].map(comment => 
        comment.id === commentId 
          ? { ...comment, isLiked: !comment.isLiked, likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1 }
          : comment
      )
    }));
  };

  const handleAddComment = (postId: number) => {
    if (newComment.trim()) {
      const newCommentObj = {
        id: Date.now(),
        author: 'You',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20woman%20portrait%20on%20clean%20white%20background%2C%20friendly%20smile%2C%20centered%20composition&width=200&height=200&seq=profile1&orientation=squarish',
        text: newComment,
        likes: 0,
        isLiked: false,
        time: 'Just now'
      };
      setPostComments(prev => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newCommentObj]
      }));
      setNewComment('');
    }
  };

  const handleCoverPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Generate a new unique banner image
      const timestamp = Date.now();
      const newBannerUrl = `https://readdy.ai/api/search-image?query=beautiful%20abstract%20gradient%20background%20with%20soft%20colors%20flowing%20design%20peaceful%20calming%20atmosphere%20modern%20minimalist%20elegant%20style&width=800&height=300&seq=banner${timestamp}&orientation=landscape`;
      setBannerPhoto(newBannerUrl);
      showToast('Cover photo updated');
    }
  };

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Generate a new unique profile image
      const timestamp = Date.now();
      const newProfileUrl = `https://readdy.ai/api/search-image?query=professional%20african%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20clean%20white%20background&width=200&height=200&seq=profile${timestamp}&orientation=squarish`;
      setProfilePhoto(newProfileUrl);
      showToast('Profile photo updated');
    }
  };

  const handleViewKinProfile = (kin: any) => {
    setSelectedKinProfile({
      name: kin.name,
      avatar: kin.image,
      bio: 'Living with chronic illness and finding strength in community. Passionate about mental health awareness and supporting others on their journey.',
      location: 'Nairobi, Kenya',
      healthJourney: {
        yearDiagnosed: '2020',
        currentStatus: kin.status
      },
      hobbies: ['Reading', 'Yoga', 'Cooking', 'Gardening'],
      mutualKins: kin.mutualKins,
      groups: 3
    });
    setShowKinProfileModal(true);
  };

  const handleAcceptKinRequest = (requestId: number) => {
    const acceptedKin = kinRequestsReceived.find(r => r.id === requestId);
    if (acceptedKin) {
      // Add to kins list with Message button
      setMyKinsList([...myKinsList, {
        id: Date.now(),
        name: acceptedKin.name,
        status: 'New Kin',
        mood: '😊',
        moodColor: '#10B981',
        mutualKins: acceptedKin.mutualKins,
        image: acceptedKin.avatar
      }]);
    }
    setKinRequestsReceived(kinRequestsReceived.filter(r => r.id !== requestId));
    showToast('Kin request accepted');
  };

  const handleRejectKinRequest = (requestId: number) => {
    setKinRequestsReceived(kinRequestsReceived.filter(r => r.id !== requestId));
    showToast('Kin request rejected');
  };

  // Profile data state
  const [profileData, setProfileData] = useState({
    fullName: 'Sarah Kimani',
    location: 'Karen, Nairobi',
    bio: 'Cancer survivor sharing my journey and supporting others through their healing process. 💪💕',
    yearDiagnosed: '2021',
    hobbies: 'Yoga, Reading, Cooking, Gardening'
  });

  // Edit form state
  const [editFormData, setEditFormData] = useState({ ...profileData });

  const handleSaveProfile = () => {
    setProfileData({ ...editFormData, currentStatus });
    setShowEditProfile(false);
    showToast('Profile updated successfully');
  };

  // Listen for unblock events from settings page
  useEffect(() => {
    const handleUnblock = (event: CustomEvent) => {
      const unblockedMember = event.detail;
      
      // Add directly to My Kins list (not as incoming request)
      setMyKinsList(prev => [...prev, {
        id: Date.now(),
        name: unblockedMember.name,
        status: 'Reconnected',
        mood: '😊',
        moodColor: '#10B981',
        mutualKins: 0,
        image: unblockedMember.avatar
      }]);
      
      showToast(`${unblockedMember.name} has been unblocked and added to your Kins`);
    };

    window.addEventListener('kinUnblocked' as any, handleUnblock);
    return () => window.removeEventListener('kinUnblocked' as any, handleUnblock);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4" style={{ paddingTop: '8px', paddingBottom: '8px' }}>
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold" style={{ color: '#003F7F' }}>Profile</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/settings')}
              className="w-6 h-6 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
            >
              <i className="ri-settings-3-line text-2xl" style={{ color: '#003F7F' }}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Cover Photo with Profile Info Overlay */}
      <div className="relative">
        <div className="w-full h-24 bg-gradient-to-br from-blue-50 to-pink-50 relative overflow-hidden">
          <img 
            src={bannerPhoto}
            alt="Cover"
            className="w-full h-full object-cover"
          />
          <label className="absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform shadow-md"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
            <i className="ri-pencil-line text-white text-sm"></i>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleCoverPhotoChange}
              className="hidden"
            />
          </label>
        </div>
        
        <div className="px-4 -mt-10">
          <div className="flex items-end gap-3 mb-2">
            <div className="relative">
              <img 
                src={profilePhoto}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-white"
              />
              <label className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform shadow-md"
                style={{ backgroundColor: '#FF1493' }}>
                <i className="ri-pencil-line text-white text-xs"></i>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleProfilePhotoChange}
                  className="hidden"
                />
              </label>
            </div>
            
            <div className="flex-1 pb-0.5">
              <h2 className="text-lg font-bold" style={{ color: '#1F2937' }}>Sarah Kimani</h2>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>
                <i className="ri-map-pin-line text-xs"></i> Karen, Nairobi
              </p>
            </div>
            
            <button 
              onClick={() => setShowEditProfile(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{ backgroundColor: '#003F7F', color: 'white' }}
            >
              Edit Profile
            </button>
          </div>

          {/* Bio */}
          <p className="text-sm mb-3" style={{ color: '#666666' }}>
            Cancer survivor sharing my journey and supporting others through their healing process. 💪💕
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-2.5 text-center">
              <p className="text-lg font-bold mb-0.5" style={{ color: '#003F7F' }}>24</p>
              <p className="text-[10px]" style={{ color: '#003F7F' }}>Posts</p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-2.5 text-center">
              <p className="text-lg font-bold mb-0.5" style={{ color: '#FF1493' }}>156</p>
              <p className="text-[10px]" style={{ color: '#FF1493' }}>Kins</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-2.5 text-center">
              <p className="text-lg font-bold mb-0.5" style={{ color: '#9333EA' }}>8</p>
              <p className="text-[10px]" style={{ color: '#9333EA' }}>Groups</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-2.5 text-center">
              <p className="text-lg font-bold mb-0.5" style={{ color: '#22C55E' }}>3</p>
              <p className="text-[10px]" style={{ color: '#22C55E' }}>Listings</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div 
        className="sticky bg-white z-20 px-4"
        style={{ top: '44px', borderBottom: '1px solid #F0F0F0' }}
      >
        <div className="flex">
          {['Posts', 'About', 'My Kins'].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                if (tab === 'Posts') {
                  setHasNewPostActivity(false);
                }
                if (tab === 'My Kins') {
                  setHasNewKinRequest(false);
                }
              }}
              className="flex-1 pb-3 text-sm font-semibold cursor-pointer relative whitespace-nowrap flex items-center justify-center gap-1"
              style={{ color: activeTab === tab ? '#003F7F' : '#9CA3AF' }}
            >
              {tab}
              {tab === 'Posts' && hasNewPostActivity && activeTab !== 'Posts' && (
                <div 
                  className="absolute top-1 right-2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#FF1493' }}
                ></div>
              )}
              {tab === 'My Kins' && hasNewKinRequest && activeTab !== 'My Kins' && (
                <div 
                  className="absolute top-1 right-2 w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#FF1493' }}
                ></div>
              )}
              {activeTab === tab && (
                <div 
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: '#003F7F' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 pt-3">
        {activeTab === 'Posts' && (
          <div>
            {/* Filter Toggle */}
            <div className="flex items-center justify-center gap-1 mb-4 bg-gray-100 rounded-full p-1">
              <button
                onClick={() => setPostsFilter('all')}
                className="flex-1 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap"
                style={{ 
                  backgroundColor: postsFilter === 'all' ? '#003F7F' : 'transparent',
                  color: postsFilter === 'all' ? 'white' : '#666666'
                }}
              >
                All Posts
              </button>
              <button
                onClick={() => setPostsFilter('saved')}
                className="flex-1 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap"
                style={{ 
                  backgroundColor: postsFilter === 'saved' ? '#003F7F' : 'transparent',
                  color: postsFilter === 'saved' ? 'white' : '#666666'
                }}
              >
                Saved
              </button>
              <button
                onClick={() => setPostsFilter('listings')}
                className="flex-1 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap"
                style={{ 
                  backgroundColor: postsFilter === 'listings' ? '#003F7F' : 'transparent',
                  color: postsFilter === 'listings' ? 'white' : '#666666'
                }}
              >
                Listings
              </button>
            </div>

            {/* Posts/Listings Grid */}
            <div className="grid grid-cols-2 gap-2">
              {filteredPosts.map((item) => (
                <div 
                  key={item.id} 
                  className="relative cursor-pointer group rounded-xl overflow-hidden bg-white"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                  onClick={() => item.type === 'listing' ? setShowListingManage(item) : setShowPostDetail(item)}
                >
                  <div className="aspect-square">
                    <img 
                      src={item.image} 
                      alt={item.type === 'listing' ? item.name : 'Post'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {item.type === 'listing' ? (
                    <>
                      {/* Listing Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 pt-8">
                        <h4 className="text-xs font-bold text-white mb-1 line-clamp-1">{item.name}</h4>
                        <p className="text-sm font-bold text-white mb-2">KES {item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-2 text-white/90">
                          <div className="flex items-center gap-1">
                            <i className="ri-eye-line text-xs"></i>
                            <span className="text-[10px]">{item.views}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <i className="ri-message-3-line text-xs"></i>
                            <span className="text-[10px]">{item.messages}</span>
                          </div>
                          {item.sold > 0 && (
                            <div className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ backgroundColor: '#22C55E' }}>
                              {item.sold} Sold
                            </div>
                          )}
                        </div>
                      </div>
                      {listingStatuses[item.id] === 'Out of Stock' && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">Out of Stock</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {/* Post Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                        <p className="text-xs text-white/90 mb-2 line-clamp-2">{item.content}</p>
                        <div className="flex items-center gap-3 text-white">
                          <div className="flex items-center gap-1">
                            <i className="ri-heart-fill text-sm"></i>
                            <span className="text-xs">{item.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <i className="ri-chat-3-fill text-sm"></i>
                            <span className="text-xs">{item.comments}</span>
                          </div>
                        </div>
                      </div>
                      {/* New activity dot on post */}
                      {(item as any).hasNewActivity && (
                        <div 
                          className="absolute top-2 right-2 w-3 h-3 rounded-full border-2 border-white"
                          style={{ backgroundColor: '#FF1493' }}
                        ></div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'About' && (
          <div className="space-y-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#003F7F' }}>
                  <i className="ri-user-heart-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#003F7F' }}>About Me</h3>
              </div>
              <p className="text-sm" style={{ color: '#666666' }}>
                Cancer survivor sharing my journey and supporting others through their healing process. 💪💕
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FF1493' }}>
                  <i className="ri-map-pin-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#FF1493' }}>Location</h3>
              </div>
              <p className="text-sm" style={{ color: '#666666' }}>Karen, Nairobi</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#9333EA' }}>
                  <i className="ri-calendar-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#9333EA' }}>Member Since</h3>
              </div>
              <p className="text-sm" style={{ color: '#666666' }}>January 2024</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#22C55E' }}>
                  <i className="ri-heart-pulse-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#22C55E' }}>Health Journey</h3>
              </div>
              <div className="space-y-1">
                <p className="text-sm" style={{ color: '#666666' }}>
                  <span className="font-semibold">Year Diagnosed:</span> 2021
                </p>
                <p className="text-sm" style={{ color: '#666666' }}>
                  <span className="font-semibold">Current Status:</span> {currentStatus}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F59E0B' }}>
                  <i className="ri-award-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#F59E0B' }}>Achievements</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#FEF3C7', color: '#F59E0B' }}>
                  🏆 Top Contributor
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#DBEAFE', color: '#3B82F6' }}>
                  💬 Active Member
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#FCE7F3', color: '#EC4899' }}>
                  ❤️ Community Helper
                </span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#6366F1' }}>
                  <i className="ri-heart-3-line text-white text-base"></i>
                </div>
                <h3 className="text-sm font-bold" style={{ color: '#6366F1' }}>Hobbies & Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#E0E7FF', color: '#6366F1' }}>
                  🧘‍♀️ Yoga
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#E0E7FF', color: '#6366F1' }}>
                  📚 Reading
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#E0E7FF', color: '#6366F1' }}>
                  🍳 Cooking
                </span>
                <span className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: '#E0E7FF', color: '#6366F1' }}>
                  🌱 Gardening
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'My Kins' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold" style={{ color: '#003F7F' }}>My Kins ({myKinsList.length})</h3>
              <button 
                onClick={() => navigate('/discover-mutual-kins')}
                className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ backgroundColor: '#FFF0F8', color: '#FF1493' }}
              >
                <i className="ri-user-add-line text-xs mr-1"></i>
                Discover Mutual Kins
              </button>
            </div>

            {/* Received Kin Requests */}
            {kinRequestsReceived.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-bold mb-2" style={{ color: '#9CA3AF' }}>RECEIVED REQUESTS</h4>
                <div className="space-y-2">
                  {kinRequestsReceived.map((request) => (
                    <div 
                      key={request.id} 
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ border: '1px solid #F0F0F0' }}
                    >
                      <img 
                        src={request.avatar} 
                        alt={request.name}
                        className="w-12 h-12 rounded-full object-cover cursor-pointer"
                        onClick={() => handleViewKinProfile({ name: request.name, image: request.avatar, mutualKins: request.mutualKins, status: 'New Kin' })}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{request.name}</p>
                        <p className="text-xs" style={{ color: '#FFB3D9' }}>{request.mutualKins} mutual kins</p>
                      </div>
                      <button 
                        onClick={() => handleAcceptKinRequest(request.id)}
                        className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                        style={{ backgroundColor: '#D1FAE5' }}
                      >
                        <i className="ri-check-line text-lg" style={{ color: '#22C55E' }}></i>
                      </button>
                      <button 
                        onClick={() => handleRejectKinRequest(request.id)}
                        className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                        style={{ backgroundColor: '#FEE2E2' }}
                      >
                        <i className="ri-close-line text-lg" style={{ color: '#EF4444' }}></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              {myKinsList.map((kin) => (
                <div 
                  key={kin.id} 
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ border: '1px solid #F0F0F0' }}
                >
                  <div className="relative cursor-pointer" onClick={() => handleViewKinProfile(kin)}>
                    <div 
                      className="w-12 h-12 rounded-full overflow-hidden"
                      style={{ border: `2px solid ${kin.moodColor}` }}
                    >
                      <img 
                        src={kin.image} 
                        alt={kin.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div 
                      className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center bg-white"
                      style={{ border: `2px solid ${kin.moodColor}` }}
                    >
                      <span className="text-xs">{kin.mood}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: '#1F2937' }}>{kin.name}</p>
                    <p className="text-xs truncate" style={{ color: '#9CA3AF' }}>{kin.status}</p>
                    <p className="text-xs" style={{ color: '#FFB3D9' }}>{kin.mutualKins} mutual kins</p>
                  </div>
                  <button 
                    onClick={() => navigate('/chat', { state: { conversation: { name: kin.name, avatar: kin.image } } })}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                    style={{ backgroundColor: '#003F7F', color: 'white' }}
                  >
                    Message
                  </button>
                  <button 
                    onClick={() => setShowKinActions(showKinActions === kin.id ? null : kin.id)}
                    className="w-8 h-8 flex items-center justify-center cursor-pointer"
                  >
                    <i className="ri-more-2-fill text-lg" style={{ color: '#9CA3AF' }}></i>
                  </button>

                  {/* Actions Menu */}
                  {showKinActions === kin.id && (
                    <div 
                      className="absolute right-4 mt-20 bg-white rounded-xl shadow-lg overflow-hidden z-10"
                      style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    >
                      <button 
                        className="w-full px-4 py-2.5 text-left text-sm cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                        style={{ color: '#F59E0B' }}
                        onClick={() => {
                          setSelectedKin(kin);
                          setShowReportUser(true);
                          setShowKinActions(null);
                        }}
                      >
                        <i className="ri-alert-line text-sm mr-2"></i>
                        Report & Block
                      </button>
                      <button 
                        className="w-full px-4 py-2.5 text-left text-sm cursor-pointer hover:bg-gray-50 whitespace-nowrap"
                        style={{ color: '#EF4444' }}
                        onClick={() => {
                          setSelectedKin(kin);
                          setShowRemoveKin(true);
                          setShowKinActions(null);
                        }}
                      >
                        <i className="ri-user-unfollow-line text-sm mr-2"></i>
                        Remove Kin
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNavigation />

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowEditProfile(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>Edit Profile</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Full Name</label>
                <input 
                  type="text" 
                  value={editFormData.fullName}
                  onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>
              
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Location</label>
                <input 
                  type="text" 
                  value={editFormData.location}
                  onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>
              
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Bio</label>
                <textarea 
                  value={editFormData.bio}
                  onChange={(e) => setEditFormData({ ...editFormData, bio: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm border resize-none"
                  style={{ borderColor: '#E0E0E0' }}
                  rows={3}
                />
              </div>

              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Year Diagnosed</label>
                <input 
                  type="text" 
                  value={editFormData.yearDiagnosed}
                  onChange={(e) => setEditFormData({ ...editFormData, yearDiagnosed: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>

              <div className="relative">
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Current Status</label>
                <button 
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  className="w-full px-4 py-3 rounded-xl text-sm flex items-center justify-between cursor-pointer border"
                  style={{ 
                    borderColor: '#E0E0E0',
                    backgroundColor: '#FFFFFF',
                    color: '#1F2937'
                  }}
                >
                  <span>{currentStatus}</span>
                  <i className={`ri-arrow-${showStatusDropdown ? 'up' : 'down'}-s-line transition-transform`} style={{ color: '#9CA3AF' }}></i>
                </button>
                
                {showStatusDropdown && (
                  <div 
                    className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl overflow-hidden z-10"
                    style={{ 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      border: '1px solid #E0E0E0'
                    }}
                  >
                    {statusOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setCurrentStatus(option);
                          setShowStatusDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm cursor-pointer transition-colors"
                        style={{ 
                          backgroundColor: currentStatus === option ? '#F3F4F6' : '#FFFFFF',
                          color: currentStatus === option ? '#003F7F' : '#1F2937'
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: '#666666' }}>Hobbies & Interests</label>
                <input 
                  type="text" 
                  value={editFormData.hobbies}
                  onChange={(e) => setEditFormData({ ...editFormData, hobbies: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm border"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>
              
              <button 
                onClick={handleSaveProfile}
                className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ backgroundColor: '#FF1493' }}
              >
                Save Changes
              </button>
            </div>
          </div>
        </>
      )}

      {/* Post Detail Modal with Comments */}
      {showPostDetail && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowPostDetail(null)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-center pt-4 pb-2">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            
            {/* Post Image */}
            <img 
              src={showPostDetail.image} 
              alt="Post"
              className="w-full h-64 object-cover"
            />
            
            {/* Post Content */}
            <div className="p-4">
              <p className="text-sm mb-3" style={{ color: '#666666' }}>{showPostDetail.content}</p>
              
              {/* Stats */}
              <div className="flex items-center gap-4 mb-4 pb-4 border-b" style={{ borderColor: '#F0F0F0' }}>
                <div className="flex items-center gap-1">
                  <i className="ri-heart-fill text-lg" style={{ color: '#EF4444' }}></i>
                  <span className="text-sm" style={{ color: '#666666' }}>{showPostDetail.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <i className="ri-chat-3-fill text-lg" style={{ color: '#9CA3AF' }}></i>
                  <span className="text-sm" style={{ color: '#666666' }}>{postComments[showPostDetail.id]?.length || 0} comments</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="mb-4">
                <h4 className="text-sm font-bold mb-3" style={{ color: '#003F7F' }}>Comments</h4>
                <div className="space-y-3 mb-4">
                  {postComments[showPostDetail.id]?.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <img 
                        src={comment.avatar} 
                        alt={comment.author}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-2xl px-3 py-2">
                          <p className="text-xs font-bold mb-1" style={{ color: '#1F2937' }}>{comment.author}</p>
                          <p className="text-sm" style={{ color: '#666666' }}>{comment.text}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-1 px-3">
                          <button 
                            onClick={() => handleCommentLike(showPostDetail.id, comment.id)}
                            className="flex items-center gap-1 cursor-pointer"
                          >
                            <span className="text-xs font-semibold" style={{ color: comment.isLiked ? '#EF4444' : '#9CA3AF' }}>
                              {comment.isLiked ? 'Liked' : 'Like'}
                            </span>
                            {comment.likes > 0 && (
                              <span className="text-xs" style={{ color: '#9CA3AF' }}>· {comment.likes}</span>
                            )}
                          </button>
                          <span className="text-xs" style={{ color: '#9CA3AF' }}>{comment.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Comment */}
                <div className="flex gap-2">
                  <img 
                    src={profilePhoto}
                    alt="You"
                    className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 flex gap-2">
                    <input 
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 px-4 py-2 rounded-full text-sm border focus:outline-none"
                      style={{ borderColor: '#E0E0E0' }}
                    />
                    <button
                      onClick={() => handleAddComment(showPostDetail.id)}
                      disabled={!newComment.trim()}
                      className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                      style={{
                        backgroundColor: newComment.trim() ? '#FF1493' : '#E0E0E0',
                        color: newComment.trim() ? '#FFFFFF' : '#9CA3AF'
                      }}
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>

              {/* Delete Button */}
              <button 
                onClick={() => {
                  if (confirm('Delete this post?')) {
                    handleDeletePost(showPostDetail.id);
                  }
                }}
                className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex items-center justify-center gap-2"
                style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}
              >
                <i className="ri-delete-bin-line text-base"></i>
                Delete Post
              </button>
            </div>
          </div>
        </>
      )}

      {/* Enhanced Listing Management Modal */}
      {showListingManage && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowListingManage(null)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            
            {/* Listing Header */}
            <div className="flex items-start gap-3 mb-4">
              <img 
                src={showListingManage.image} 
                alt={showListingManage.name}
                className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
              />
              <div className="flex-1">
                <h3 className="text-base font-bold mb-1" style={{ color: '#003F7F' }}>Manage Listing</h3>
                <h4 className="text-sm font-bold mb-1" style={{ color: '#1F2937' }}>{showListingManage.name}</h4>
                <p className="text-lg font-bold" style={{ color: '#FF1493' }}>KES {showListingManage.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ 
                backgroundColor: listingStatuses[showListingManage.id] === 'Out of Stock' ? '#FEE2E2' : '#D1FAE5',
                color: listingStatuses[showListingManage.id] === 'Out of Stock' ? '#EF4444' : '#22C55E'
              }}>
                <div className="w-2 h-2 rounded-full" style={{ 
                  backgroundColor: listingStatuses[showListingManage.id] === 'Out of Stock' ? '#EF4444' : '#22C55E'
                }}></div>
                <span className="text-xs font-semibold">{listingStatuses[showListingManage.id]}</span>
              </div>
            </div>
            
            {/* Performance Stats */}
            <div className="mb-4">
              <h4 className="text-xs font-bold mb-2" style={{ color: '#666666' }}>PERFORMANCE</h4>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <i className="ri-eye-line text-lg mb-1" style={{ color: '#003F7F' }}></i>
                  <p className="text-base font-bold" style={{ color: '#003F7F' }}>{showListingManage.views}</p>
                  <p className="text-[10px]" style={{ color: '#003F7F' }}>Views</p>
                </div>
                <div className="bg-pink-50 rounded-xl p-3 text-center">
                  <i className="ri-bookmark-line text-lg mb-1" style={{ color: '#FF1493' }}></i>
                  <p className="text-base font-bold" style={{ color: '#FF1493' }}>{showListingManage.saves}</p>
                  <p className="text-[10px]" style={{ color: '#FF1493' }}>Saves</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <i className="ri-message-3-line text-lg mb-1" style={{ color: '#9333EA' }}></i>
                  <p className="text-base font-bold" style={{ color: '#9333EA' }}>{showListingManage.messages}</p>
                  <p className="text-[10px]" style={{ color: '#9333EA' }}>Messages</p>
                </div>
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <i className="ri-shopping-bag-line text-lg mb-1" style={{ color: '#22C55E' }}></i>
                  <p className="text-base font-bold" style={{ color: '#22C55E' }}>{showListingManage.sold}</p>
                  <p className="text-[10px]" style={{ color: '#22C55E' }}>Sold</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-4">
              <h4 className="text-xs font-bold mb-2" style={{ color: '#666666' }}>QUICK ACTIONS</h4>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => {
                    setSelectedListing(showListingManage);
                    setShowEditPrice(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer active:scale-95 transition-transform"
                  style={{ borderColor: '#E0E0E0' }}
                >
                  <i className="ri-price-tag-3-line text-lg" style={{ color: '#003F7F' }}></i>
                  <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>Edit Price</span>
                </button>
                <button 
                  onClick={() => {
                    setSelectedListing(showListingManage);
                    setShowEditStock(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer active:scale-95 transition-transform"
                  style={{ borderColor: '#E0E0E0' }}
                >
                  <i className="ri-stack-line text-lg" style={{ color: '#003F7F' }}></i>
                  <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>Update Stock</span>
                </button>
                <button 
                  onClick={() => {
                    setSelectedListing(showListingManage);
                    setShowEditPhotos(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer active:scale-95 transition-transform"
                  style={{ borderColor: '#E0E0E0' }}
                >
                  <i className="ri-image-line text-lg" style={{ color: '#003F7F' }}></i>
                  <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>Edit Photos</span>
                </button>
                <button 
                  onClick={() => {
                    setSelectedListing(showListingManage);
                    setShowEditDetails(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border cursor-pointer active:scale-95 transition-transform"
                  style={{ borderColor: '#E0E0E0' }}
                >
                  <i className="ri-file-text-line text-lg" style={{ color: '#003F7F' }}></i>
                  <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>Edit Details</span>
                </button>
              </div>
            </div>

            {/* Listing Management Actions */}
            <div className="space-y-2">
              <button 
                onClick={() => {
                  setShowListingManage(null);
                  navigate('/marketplace/create-listing');
                }}
                className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex items-center justify-center gap-2"
                style={{ backgroundColor: '#003F7F', color: 'white' }}
              >
                <i className="ri-edit-line text-base"></i>
                Edit Full Listing
              </button>
              
              {listingStatuses[showListingManage.id] === 'Active' ? (
                <button 
                  onClick={() => handleMarkOutOfStock(showListingManage.id)}
                  className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform border whitespace-nowrap flex items-center justify-center gap-2"
                  style={{ borderColor: '#F59E0B', color: '#F59E0B', backgroundColor: '#FEF3C7' }}
                >
                  <i className="ri-pause-circle-line text-base"></i>
                  Mark Out of Stock
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setListingStatuses(prev => ({ ...prev, [showListingManage.id]: 'Active' }));
                    showToast('Listing marked as Active');
                  }}
                  className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform border whitespace-nowrap flex items-center justify-center gap-2"
                  style={{ borderColor: '#22C55E', color: '#22C55E', backgroundColor: '#D1FAE5' }}
                >
                  <i className="ri-play-circle-line text-base"></i>
                  Mark as Available
                </button>
              )}

              <button 
                onClick={() => {
                  setSelectedListing(showListingManage);
                  setShowBoostListing(true);
                }}
                className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform border whitespace-nowrap flex items-center justify-center gap-2"
                style={{ borderColor: '#9333EA', color: '#9333EA', backgroundColor: '#F3E8FF' }}
              >
                <i className="ri-rocket-line text-base"></i>
                Boost Listing
              </button>

              <button 
                onClick={() => {
                  if (confirm('Delete this listing?')) {
                    handleDeleteListing(showListingManage.id);
                  }
                }}
                className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex items-center justify-center gap-2"
                style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}
              >
                <i className="ri-delete-bin-line text-base"></i>
                Delete Listing
              </button>
            </div>
          </div>
        </>
      )}

      {/* Kin Profile Modal */}
      {showKinProfileModal && selectedKinProfile && (
        <KinProfileModal
          kin={selectedKinProfile}
          onClose={() => setShowKinProfileModal(false)}
        />
      )}

      {/* Modals */}
      {showEditPrice && selectedListing && (
        <EditPriceModal
          isOpen={showEditPrice}
          onClose={() => setShowEditPrice(false)}
          currentPrice={selectedListing.price}
          onSave={(newPrice) => {
            showToast('Price updated successfully');
            setShowEditPrice(false);
          }}
        />
      )}

      {showEditStock && selectedListing && (
        <EditStockModal
          isOpen={showEditStock}
          onClose={() => setShowEditStock(false)}
          currentStock={selectedListing.sold || 0}
          onSave={(newStock) => {
            showToast('Stock updated successfully');
            setShowEditStock(false);
          }}
        />
      )}

      {showEditPhotos && selectedListing && (
        <EditPhotosModal
          isOpen={showEditPhotos}
          onClose={() => setShowEditPhotos(false)}
          currentPhotos={[selectedListing.image]}
          onSave={(newPhotos) => {
            showToast('Photos updated successfully');
            setShowEditPhotos(false);
          }}
        />
      )}

      {showEditDetails && selectedListing && (
        <EditDetailsModal
          isOpen={showEditDetails}
          onClose={() => setShowEditDetails(false)}
          currentDetails={{
            title: selectedListing.name,
            description: 'Product description',
            category: 'Baby Gear',
            condition: 'Good'
          }}
          onSave={(newDetails) => {
            showToast('Details updated successfully');
            setShowEditDetails(false);
          }}
        />
      )}

      {showBoostListing && selectedListing && (
        <BoostListingModal
          isOpen={showBoostListing}
          onClose={() => setShowBoostListing(false)}
          listingTitle={selectedListing.name}
          onBoost={(duration) => {
            showToast(`Listing boosted for ${duration} days`);
            setShowBoostListing(false);
          }}
        />
      )}

      {showReportUser && selectedKin && (
        <ReportUserModal
          isOpen={showReportUser}
          onClose={() => setShowReportUser(false)}
          userName={selectedKin.name}
          onReport={(reason, details) => {
            // Remove from kins list
            setMyKinsList(myKinsList.filter(k => k.id !== selectedKin.id));
            
            // Add to blocked members (this would sync with settings page in real app)
            const blockedMember = {
              id: selectedKin.id.toString(),
              name: selectedKin.name,
              avatar: selectedKin.image,
              blockedDate: 'Just now'
            };
            
            // Store in localStorage to sync with settings
            try {
              const existing = localStorage.getItem('blockedMembers');
              const blocked = existing ? JSON.parse(existing) : [];
              blocked.push(blockedMember);
              localStorage.setItem('blockedMembers', JSON.stringify(blocked));
            } catch (e) {
              console.warn('Failed to save blocked member:', e);
            }
            
            showToast(`${selectedKin.name} has been reported and blocked`);
            setShowReportUser(false);
          }}
        />
      )}

      {showRemoveKin && selectedKin && (
        <RemoveKinModal
          isOpen={showRemoveKin}
          onClose={() => setShowRemoveKin(false)}
          kinName={selectedKin.name}
          onConfirm={() => {
            // Remove from kins list - cuts all contact except support group messages
            setMyKinsList(myKinsList.filter(k => k.id !== selectedKin.id));
            showToast(`${selectedKin.name} removed from your Kins`);
            setShowRemoveKin(false);
          }}
        />
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] px-6 py-3 rounded-full shadow-lg"
          style={{ backgroundColor: '#22C55E' }}
        >
          <p className="text-white text-sm font-semibold">{toastMessage}</p>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;