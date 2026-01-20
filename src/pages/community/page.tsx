import { useState } from 'react';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import GroupDetailModal from './components/GroupDetailModal';
import EventDetailModal from './components/EventDetailModal';
import ResourceViewerModal from './components/ResourceViewerModal';
import CreateGroupModal from './components/CreateGroupModal';
import CreateEventModal from './components/CreateEventModal';
import SearchModal from '../home/components/SearchModal';
import CustomConfirm from '../../components/base/CustomConfirm';
import Toast from '../../components/base/Toast';

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState<'groups' | 'events' | 'resources'>('groups');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showMyGroupsOnly, setShowMyGroupsOnly] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [bookmarkedResources, setBookmarkedResources] = useState<Set<number>>(new Set());
  const [showLeaveGroupConfirm, setShowLeaveGroupConfirm] = useState<any>(null);
  const [showWithdrawRequestConfirm, setShowWithdrawRequestConfirm] = useState<any>(null);
  const [showWithdrawEventConfirm, setShowWithdrawEventConfirm] = useState<any>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // New activity indicators
  const [hasNewGroups, setHasNewGroups] = useState(true);
  const [hasNewEvents, setHasNewEvents] = useState(true);
  const [hasNewResources, setHasNewResources] = useState(true);

  const categories = ['All', 'Chronic & Life-Limiting', 'Mental Health', 'Caregivers', 'Wellness', 'Survivors'];

  const [groups, setGroups] = useState([
    {
      id: 1,
      name: 'Diabetes Warriors Kenya',
      banner: 'https://readdy.ai/api/search-image?query=supportive%20diabetes%20community%20group%20meeting%20with%20diverse%20people%20in%20bright%20modern%20room%20with%20medical%20posters&width=800&height=400&seq=grp1&orientation=landscape',
      description: 'A supportive community for people living with diabetes, sharing tips, recipes, and encouragement.',
      members: 1247,
      engagement: 'High',
      location: 'Nairobi, Kenya',
      isVirtual: false,
      category: 'Chronic & Life-Limiting',
      joined: true,
      isPrivate: false,
      moderator: { name: 'Dr. Sarah Kimani', avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%20portrait%20smiling%20warm%20friendly&width=200&height=200&seq=mod1&orientation=squarish' },
      rules: ['Be respectful and supportive', 'No medical advice without credentials', 'Share experiences, not products'],
    },
    {
      id: 2,
      name: 'Mental Health Matters',
      banner: 'https://readdy.ai/api/search-image?query=peaceful%20mental%20health%20support%20group%20in%20calming%20blue%20room%20with%20plants%20and%20natural%20light&width=800&height=400&seq=grp2&orientation=landscape',
      description: 'Safe space for mental health discussions, coping strategies, and peer support.',
      members: 892,
      engagement: 'Medium',
      location: 'Virtual',
      isVirtual: true,
      category: 'Mental Health',
      joined: false,
      pending: true,
      isPrivate: true,
      moderator: { name: 'Grace Muthoni', avatar: 'https://readdy.ai/api/search-image?query=compassionate%20african%20female%20counselor%20portrait%20professional%20warm&width=200&height=200&seq=mod2&orientation=squarish' },
      rules: ['Confidentiality is paramount', 'Trigger warnings required', 'Professional help encouraged'],
    },
    {
      id: 3,
      name: 'Cancer Survivors Circle',
      banner: 'https://readdy.ai/api/search-image?query=hopeful%20cancer%20survivors%20support%20group%20with%20pink%20ribbons%20in%20bright%20encouraging%20space&width=800&height=400&seq=grp3&orientation=landscape',
      description: 'Connecting cancer survivors and their families for hope, healing, and shared experiences.',
      members: 634,
      engagement: 'High',
      location: 'Mombasa, Kenya',
      isVirtual: false,
      category: 'Survivors',
      joined: true,
      isPrivate: false,
      moderator: { name: 'Michelle Wanjiru', avatar: 'https://readdy.ai/api/search-image?query=strong%20african%20female%20cancer%20survivor%20portrait%20inspiring%20confident&width=200&height=200&seq=mod3&orientation=squarish' },
      rules: ['Share your journey authentically', 'Respect different treatment choices', 'Celebrate small victories'],
    },
    {
      id: 4,
      name: 'Caregivers United',
      banner: 'https://readdy.ai/api/search-image?query=caring%20caregiver%20support%20group%20meeting%20with%20compassionate%20people%20in%20warm%20welcoming%20room&width=800&height=400&seq=grp4&orientation=landscape',
      description: 'Support network for family caregivers navigating the challenges of caring for loved ones.',
      members: 456,
      engagement: 'Low',
      location: 'Kisumu, Kenya',
      isVirtual: false,
      category: 'Caregivers',
      joined: false,
      pending: false,
      isPrivate: false,
      moderator: { name: 'Peter Kamau', avatar: 'https://readdy.ai/api/search-image?query=kind%20african%20male%20caregiver%20portrait%20gentle%20professional&width=200&height=200&seq=mod4&orientation=squarish' },
      rules: ['Self-care is not selfish', 'Share resources freely', 'No judgment zone'],
    },
  ]);

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Weekly Support Circle',
      organizer: 'Sarah Kimani',
      image: 'https://readdy.ai/api/search-image?query=warm%20support%20group%20circle%20meeting%20with%20people%20sitting%20together%20in%20bright%20room&width=800&height=400&seq=evt1&orientation=landscape',
      date: 'Today',
      time: '7:00 PM',
      attending: 12,
      location: 'Community Center, Karen',
      isVirtual: false,
      fee: null,
      isAttending: true,
      description: 'Join us for our weekly support circle where we share experiences, challenges, and victories in managing diabetes.',
      requiresRegistration: false,
    },
    {
      id: 2,
      title: 'Nutrition Workshop',
      organizer: 'Michelle Wanjiru',
      image: 'https://readdy.ai/api/search-image?query=nutrition%20workshop%20with%20healthy%20colorful%20food%20display%20educational%20session%20bright%20modern%20space&width=800&height=400&seq=evt2&orientation=landscape',
      date: 'Tomorrow',
      time: '2:00 PM',
      fee: 500,
      attending: 45,
      location: 'Google Meet',
      isVirtual: true,
      platform: 'Google Meet',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      isAttending: true,
      description: 'Learn about balanced nutrition for chronic conditions with certified nutritionist Dr. Michelle Wanjiru.',
      requiresRegistration: true,
    },
    {
      id: 3,
      title: 'Yoga for Healing',
      organizer: 'Grace Muthoni',
      image: 'https://readdy.ai/api/search-image?query=peaceful%20outdoor%20yoga%20session%20in%20nature%20with%20group%20exercise%20morning%20sunlight&width=800&height=400&seq=evt3&orientation=landscape',
      date: 'Saturday',
      time: '9:00 AM',
      attending: 28,
      location: 'Karura Forest',
      isVirtual: false,
      fee: null,
      isAttending: false,
      description: 'Gentle yoga practice designed for healing and stress relief. All levels welcome.',
      requiresRegistration: true,
    },
    {
      id: 4,
      title: 'Free Health Screening',
      organizer: 'Dr. Peter Kamau',
      image: 'https://readdy.ai/api/search-image?query=medical%20health%20screening%20event%20with%20healthcare%20professionals%20in%20clean%20modern%20clinic&width=800&height=400&seq=evt4&orientation=landscape',
      date: 'Next Week',
      time: '8:00 AM',
      attending: 156,
      location: 'Zoom',
      isVirtual: true,
      platform: 'Zoom',
      meetingLink: 'https://zoom.us/j/123456789',
      fee: null,
      isAttending: false,
      description: 'Free health screening and consultation with licensed healthcare providers. Blood pressure, glucose, and BMI checks available.',
      requiresRegistration: true,
    },
  ]);

  const resources = [
    {
      id: 1,
      title: 'Understanding Breast Cancer Stages',
      category: 'Medical',
      type: 'Article',
      image: 'https://readdy.ai/api/search-image?query=medical%20illustration%20showing%20breast%20cancer%20stages%20diagram%2C%20educational%20healthcare%20infographic%2C%20clean%20professional%20medical%20design%20with%20pink%20ribbon%20awareness%20symbol&width=800&height=450&seq=bcstages&orientation=landscape',
      description: 'Comprehensive guide on the different stages of breast cancer and what they mean for treatment.',
      views: 1876,
      comments: 3,
      rating: 4.8,
      author: 'Dr. Sarah Kimani',
      progress: 100
    },
    {
      id: 2,
      title: 'Nutrition During Chemotherapy',
      category: 'Wellness',
      type: 'Video',
      image: 'https://readdy.ai/api/search-image?query=healthy%20nutritious%20meal%20with%20fresh%20vegetables%20and%20fruits%20on%20clean%20white%20table%2C%20wellness%20food%20photography%2C%20vibrant%20colors%2C%20simple%20background&width=800&height=450&seq=nutrition&orientation=landscape',
      description: 'Expert advice on maintaining proper nutrition and managing side effects during cancer treatment.',
      views: 2341,
      comments: 2,
      rating: 4.9,
      author: 'Nutritionist Mary Wanjiku',
      progress: 45,
      videoUrl: 'https://example.com/video.mp4'
    },
    {
      id: 3,
      title: 'Mindfulness and Meditation',
      category: 'Mental Health',
      type: 'Audio',
      image: 'https://readdy.ai/api/search-image?query=peaceful%20meditation%20scene%20with%20person%20in%20serene%20natural%20environment%2C%20calm%20wellness%20atmosphere%2C%20soft%20lighting%2C%20tranquil%20simple%20background&width=800&height=450&seq=meditation&orientation=landscape',
      description: 'Guided meditation sessions to help manage stress and anxiety during your cancer journey.',
      views: 1523,
      comments: 0,
      rating: 4.7,
      author: 'Grace Muthoni',
      progress: 0,
      audioUrl: 'https://example.com/audio.mp3'
    },
    {
      id: 4,
      title: 'Exercise After Surgery',
      category: 'Physical Health',
      type: 'Video',
      image: 'https://readdy.ai/api/search-image?query=gentle%20exercise%20and%20stretching%20movements%2C%20rehabilitation%20therapy%2C%20wellness%20activity%2C%20bright%20clean%20studio%20setting%2C%20simple%20background&width=800&height=450&seq=exercise&orientation=landscape',
      description: 'Safe exercises and physical activities recommended for post-surgery recovery.',
      views: 1987,
      comments: 0,
      rating: 4.6,
      author: 'Physiotherapist John Omondi',
      progress: 0,
      videoUrl: 'https://example.com/video2.mp4'
    },
    {
      id: 5,
      title: 'Financial Planning for Treatment',
      category: 'Financial',
      type: 'Article',
      image: 'https://readdy.ai/api/search-image?query=financial%20planning%20documents%20and%20calculator%20on%20desk%2C%20healthcare%20cost%20management%2C%20professional%20clean%20office%20setting%2C%20simple%20background&width=800&height=450&seq=finance&orientation=landscape',
      description: 'Practical tips on managing medical expenses and accessing financial assistance programs.',
      views: 2156,
      comments: 2,
      rating: 4.8,
      author: 'Financial Advisor Peter Maina',
      progress: 0
    },
    {
      id: 6,
      title: 'Hair Care During Treatment',
      category: 'Beauty & Care',
      type: 'Article',
      image: 'https://readdy.ai/api/search-image?query=hair%20care%20products%20and%20accessories%20for%20cancer%20patients%2C%20gentle%20beauty%20care%20items%2C%20soft%20pastel%20colors%2C%20clean%20simple%20background&width=800&height=450&seq=haircare&orientation=landscape',
      description: 'Tips for managing hair loss and scalp care during chemotherapy treatment.',
      views: 1654,
      comments: 2,
      rating: 4.7,
      author: 'Beauty Specialist Faith Wambui',
      progress: 0
    },
    {
      id: 7,
      title: 'Understanding Kenya\'s Social Health Authority (SHA)',
      category: 'Community Support',
      type: 'Article',
      image: 'https://readdy.ai/api/search-image?query=kenya%20healthcare%20system%20illustration%20with%20medical%20cross%20symbol%20and%20people%20receiving%20care%2C%20professional%20healthcare%20infographic%20design%2C%20green%20and%20white%20colors%20representing%20kenyan%20healthcare%2C%20simple%20clean%20background&width=800&height=450&seq=shakenya&orientation=landscape',
      description: 'Complete guide to SHA insurance coverage, benefits, registration process, and how to access healthcare services under Kenya\'s universal health system.',
      views: 1876,
      comments: 2,
      rating: 4.9,
      author: 'Healthcare Policy Expert James Mutua',
      progress: 0
    },
    {
      id: 8,
      title: 'Kenya Income Tax Exemption for PWD',
      category: 'Financial',
      type: 'Article',
      image: 'https://readdy.ai/api/search-image?query=kenya%20tax%20documents%20and%20disability%20certificate%20on%20desk%2C%20financial%20planning%20for%20persons%20with%20disabilities%2C%20professional%20office%20setting%2C%20simple%20clean%20background&width=800&height=450&seq=pwdtax&orientation=landscape',
      description: 'Comprehensive guide on tax exemptions and benefits available for persons with disabilities in Kenya, including how to apply and claim your rights.',
      views: 2234,
      comments: 3,
      rating: 4.8,
      author: 'Tax Consultant Anne Njoroge',
      progress: 0
    },
    {
      id: 9,
      title: 'Support Groups Near You',
      category: 'Community Support',
      type: 'Directory',
      image: 'https://readdy.ai/api/search-image?query=diverse%20group%20of%20people%20holding%20hands%20in%20supportive%20circle%2C%20community%20support%20gathering%2C%20warm%20welcoming%20atmosphere%2C%20simple%20background&width=800&height=450&seq=support&orientation=landscape',
      description: 'Find local and online support groups for cancer patients and caregivers in your area.',
      views: 2543,
      comments: 0,
      rating: 4.6,
      author: 'Community Coordinator Lucy Akinyi',
      progress: 0
    }
  ];

  const filteredGroups = groups.filter(group => {
    if (showMyGroupsOnly && !group.joined) return false;
    if (activeCategory !== 'All' && group.category !== activeCategory) return false;
    return true;
  });

  const engagementColors = {
    High: '#22C55E',
    Medium: '#FBBF24',
    Low: '#EF4444',
  };

  const toggleBookmark = (resourceId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedResources(prev => {
      const newSet = new Set(prev);
      if (newSet.has(resourceId)) {
        newSet.delete(resourceId);
      } else {
        newSet.add(resourceId);
      }
      return newSet;
    });
  };

  const handleLeaveGroup = (group: any) => {
    setShowLeaveGroupConfirm(group);
  };

  const confirmLeaveGroup = () => {
    if (showLeaveGroupConfirm) {
      setGroups(groups.map(g => 
        g.id === showLeaveGroupConfirm.id ? { ...g, joined: false } : g
      ));
      setToastMessage(`Left ${showLeaveGroupConfirm.name}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setShowLeaveGroupConfirm(null);
  };

  const handleWithdrawRequest = (group: any) => {
    setShowWithdrawRequestConfirm(group);
  };

  const confirmWithdrawRequest = () => {
    if (showWithdrawRequestConfirm) {
      setGroups(groups.map(g => 
        g.id === showWithdrawRequestConfirm.id ? { ...g, pending: false } : g
      ));
      setToastMessage('Request withdrawn');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setShowWithdrawRequestConfirm(null);
  };

  const handleWithdrawEvent = (event: any) => {
    setShowWithdrawEventConfirm(event);
  };

  const confirmWithdrawEvent = () => {
    if (showWithdrawEventConfirm) {
      setEvents(events.map(e => 
        e.id === showWithdrawEventConfirm.id ? { ...e, isAttending: false } : e
      ));
      setToastMessage('Withdrawn from event');
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    setShowWithdrawEventConfirm(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      <TopHeader onSearchClick={() => setShowSearchModal(true)} />

      {/* Tabs */}
      <div 
        className="fixed left-0 right-0 bg-white z-40 px-4"
        style={{ 
          top: '44px'
        }}
      >
        <div className="flex gap-1 p-1 rounded-full" style={{ backgroundColor: '#F5F5F5' }}>
          <button
            onClick={() => {
              setActiveTab('groups');
              setHasNewGroups(false);
            }}
            className="flex-1 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap relative"
            style={{
              backgroundColor: activeTab === 'groups' ? '#003F7F' : 'transparent',
              color: activeTab === 'groups' ? '#FFFFFF' : '#666666',
            }}
          >
            Groups
            {hasNewGroups && activeTab !== 'groups' && (
              <div 
                className="absolute top-1 right-2 w-2 h-2 rounded-full"
                style={{ backgroundColor: '#FF1493' }}
              ></div>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('events');
              setHasNewEvents(false);
            }}
            className="flex-1 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap relative"
            style={{
              backgroundColor: activeTab === 'events' ? '#003F7F' : 'transparent',
              color: activeTab === 'events' ? '#FFFFFF' : '#666666',
            }}
          >
            Events
            {hasNewEvents && activeTab !== 'events' && (
              <div 
                className="absolute top-1 right-2 w-2 h-2 rounded-full"
                style={{ backgroundColor: '#FF1493' }}
              ></div>
            )}
          </button>
          <button
            onClick={() => {
              setActiveTab('resources');
              setHasNewResources(false);
            }}
            className="flex-1 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap relative"
            style={{
              backgroundColor: activeTab === 'resources' ? '#003F7F' : 'transparent',
              color: activeTab === 'resources' ? '#FFFFFF' : '#666666',
            }}
          >
            Resources
            {hasNewResources && activeTab !== 'resources' && (
              <div 
                className="absolute top-1 right-2 w-2 h-2 rounded-full"
                style={{ backgroundColor: '#FF1493' }}
              ></div>
            )}
          </button>
        </div>
      </div>

      {/* Category Filters - Fixed */}
      {activeTab === 'groups' && (
        <div 
          className="fixed top-[92px] left-0 right-0 bg-white z-30 px-4 py-2"
          style={{ borderBottom: '1px solid #F0F0F0' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex-1 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <div className="flex gap-2 pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap active:scale-95 transition-all"
                    style={{
                      backgroundColor: activeCategory === cat ? '#FF1493' : '#F3F4F6',
                      color: activeCategory === cat ? '#FFFFFF' : '#666666',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setShowMyGroupsOnly(!showMyGroupsOnly)}
              className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-all flex-shrink-0"
              style={{
                backgroundColor: showMyGroupsOnly ? '#003F7F' : '#F3F4F6',
              }}
            >
              <i 
                className="ri-filter-3-line text-base"
                style={{ color: showMyGroupsOnly ? '#FFFFFF' : '#666666' }}
              ></i>
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className={`px-4 pb-4 ${activeTab === 'groups' ? 'pt-[148px]' : 'pt-28'}`}>
        {activeTab === 'groups' && (
          <>
            {/* Groups List */}
            <div className="space-y-3">
              {filteredGroups.map((group) => (
                <div
                  key={group.id}
                  onClick={() => setSelectedGroup(group)}
                  className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-98 transition-all"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                >
                  <div className="relative h-36">
                    <img alt={group.name} className="w-full h-full object-cover object-top" src={group.banner} />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-bold mb-1" style={{ color: '#003F7F' }}>{group.name}</h3>
                    <p className="text-xs mb-3 line-clamp-2" style={{ color: '#666666' }}>{group.description}</p>
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#666666' }}>
                      <div className="flex items-center gap-1">
                        <i className="ri-group-line"></i>
                        <span>{group.members}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <i 
                          className="ri-bar-chart-fill text-sm"
                          style={{ color: engagementColors[group.engagement as keyof typeof engagementColors] }}
                        ></i>
                        <span>{group.engagement}</span>
                      </div>
                      <div className="flex items-center gap-1 flex-1 min-w-0">
                        {group.isVirtual ? (
                          <>
                            <i className="ri-computer-line"></i>
                            <span>Virtual</span>
                          </>
                        ) : (
                          <>
                            <i className="ri-map-pin-line"></i>
                            <span className="truncate">{group.location}</span>
                          </>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (group.joined) {
                            handleLeaveGroup(group);
                          } else if (group.pending) {
                            handleWithdrawRequest(group);
                          } else {
                            // Handle join
                          }
                        }}
                        className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex-shrink-0"
                        style={{
                          backgroundColor: group.joined ? '#D1FAE5' : group.pending ? '#F5F5F5' : '#FF1493',
                          color: group.joined ? '#22C55E' : group.pending ? '#9CA3AF' : '#FFFFFF',
                        }}
                      >
                        {group.joined ? 'Joined' : group.pending ? 'Pending' : 'Join'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'events' && (
          <div className="space-y-3">
            {events.map((event) => (
              <div
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-98 transition-all"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <div className="relative h-36">
                  <img alt={event.title} className="w-full h-full object-cover object-top" src={event.image} />
                  {event.requiresRegistration && (
                    <div 
                      className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                    >
                      <i className="ri-file-list-3-line text-white text-sm"></i>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#003F7F' }}>{event.title}</h3>
                  <p className="text-xs mb-2" style={{ color: '#666666' }}>Organized by {event.organizer}</p>
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <div className="flex items-center gap-1 text-xs" style={{ color: '#666666' }}>
                      <i className="ri-calendar-line"></i>
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs" style={{ color: '#666666' }}>
                      <i className="ri-time-line"></i>
                      <span>{event.time}</span>
                    </div>
                    {event.fee && (
                      <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#003F7F' }}>
                        <span>KES {event.fee}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#666666' }}>
                      <div className="flex items-center gap-1">
                        <i className="ri-group-line"></i>
                        <span>{event.attending} attending</span>
                      </div>
                      {event.isVirtual ? (
                        <div className="flex items-center gap-1">
                          {event.platform === 'Zoom' ? (
                            <i className="ri-vidicon-fill" style={{ color: '#2D8CFF' }}></i>
                          ) : (
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                          )}
                          <span>{event.platform}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <i className="ri-map-pin-line"></i>
                          <span className="truncate max-w-24">{event.location}</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (event.isAttending) {
                          handleWithdrawEvent(event);
                        } else {
                          // Handle join
                        }
                      }}
                      className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap transition-all active:scale-95"
                      style={{
                        backgroundColor: event.isAttending ? '#D1FAE5' : '#FF1493',
                        color: event.isAttending ? '#22C55E' : '#FFFFFF',
                      }}
                    >
                      {event.isAttending ? 'Attending' : 'Join'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-3">
            {resources.map((resource) => (
              <div
                key={resource.id}
                onClick={() => setSelectedResource(resource)}
                className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-98 transition-all"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
              >
                <div className="relative h-36">
                  <img alt={resource.title} className="w-full h-full object-cover object-top" src={resource.image} />
                  {resource.type === 'Video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                      >
                        <i className="ri-play-fill text-2xl text-white"></i>
                      </div>
                    </div>
                  )}
                  {resource.progress > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}>
                      <div 
                        className="h-full"
                        style={{ 
                          backgroundColor: '#22C55E',
                          width: `${resource.progress}%`
                        }}
                      ></div>
                    </div>
                  )}
                  {resource.progress === 100 && (
                    <button
                      onClick={(e) => toggleBookmark(resource.id, e)}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
                    >
                      <i 
                        className={`${bookmarkedResources.has(resource.id) ? 'ri-bookmark-fill' : 'ri-bookmark-line'} text-base`}
                        style={{ color: bookmarkedResources.has(resource.id) ? '#FF1493' : '#9CA3AF' }}
                      ></i>
                    </button>
                  )}
                </div>
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-2">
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
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#003F7F' }}>{resource.title}</h3>
                  <p className="text-xs mb-2 line-clamp-2" style={{ color: '#666666' }}>{resource.description}</p>
                  <div className="flex items-center justify-between text-xs" style={{ color: '#9CA3AF' }}>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <i className="ri-eye-line"></i>
                        <span>{resource.views}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <i className="ri-chat-3-line"></i>
                        <span>{resource.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <i className="ri-star-fill" style={{ color: '#FBBF24' }}></i>
                        <span>{resource.rating}</span>
                      </div>
                    </div>
                    {resource.progress > 0 && resource.progress < 100 && (
                      <span className="text-xs font-medium" style={{ color: '#22C55E' }}>
                        {resource.progress}%
                      </span>
                    )}
                    {resource.progress === 0 && (
                      <button
                        onClick={(e) => toggleBookmark(resource.id, e)}
                        className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                      >
                        <i 
                          className={`${bookmarkedResources.has(resource.id) ? 'ri-bookmark-fill' : 'ri-bookmark-line'} text-lg`}
                          style={{ color: bookmarkedResources.has(resource.id) ? '#FF1493' : '#9CA3AF' }}
                        ></i>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAB for Create Event */}
      {activeTab === 'events' && (
        <button
          onClick={() => setShowCreateEvent(true)}
          className="fixed w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40 cursor-pointer active:scale-95 transition-all"
          style={{ 
            backgroundColor: '#003F7F',
            bottom: '80px',
            right: '16px',
          }}
        >
          <i className="ri-add-line text-white text-2xl"></i>
        </button>
      )}

      {/* FAB for Create Group */}
      {activeTab === 'groups' && (
        <button
          onClick={() => setShowCreateGroup(true)}
          className="fixed w-14 h-14 rounded-full shadow-lg flex items-center justify-center z-40 cursor-pointer active:scale-95 transition-all"
          style={{ 
            backgroundColor: '#003F7F',
            bottom: '80px',
            right: '16px',
          }}
        >
          <i className="ri-add-line text-white text-2xl"></i>
        </button>
      )}

      <BottomNavigation />

      {/* Modals */}
      {selectedGroup && (
        <GroupDetailModal 
          group={selectedGroup} 
          onClose={() => setSelectedGroup(null)} 
        />
      )}
      {selectedEvent && (
        <EventDetailModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
      {selectedResource && (
        <ResourceViewerModal 
          resource={selectedResource} 
          onClose={() => setSelectedResource(null)} 
        />
      )}
      {showCreateGroup && (
        <CreateGroupModal onClose={() => setShowCreateGroup(false)} />
      )}
      {showCreateEvent && (
        <CreateEventModal onClose={() => setShowCreateEvent(false)} />
      )}

      {/* Search Modal */}
      {showSearchModal && (
        <SearchModal onClose={() => setShowSearchModal(false)} />
      )}

      {/* Confirmation Modals */}
      {showLeaveGroupConfirm && (
        <CustomConfirm
          isOpen={true}
          onClose={() => setShowLeaveGroupConfirm(null)}
          onConfirm={confirmLeaveGroup}
          title="Leave Group?"
          message={`Are you sure you want to leave ${showLeaveGroupConfirm.name}? You'll need to request to join again.`}
          confirmText="Leave Group"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {showWithdrawRequestConfirm && (
        <CustomConfirm
          isOpen={true}
          onClose={() => setShowWithdrawRequestConfirm(null)}
          onConfirm={confirmWithdrawRequest}
          title="Withdraw Request?"
          message={`Are you sure you want to withdraw your request to join ${showWithdrawRequestConfirm.name}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {showWithdrawEventConfirm && (
        <CustomConfirm
          isOpen={true}
          onClose={() => setShowWithdrawEventConfirm(null)}
          onConfirm={confirmWithdrawEvent}
          title="Withdraw from Event?"
          message={`Are you sure you want to withdraw from ${showWithdrawEventConfirm.title}?`}
          confirmText="Withdraw"
          cancelText="Cancel"
          type="warning"
        />
      )}

      {/* Toast */}
      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}

      <style>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default CommunityPage;
