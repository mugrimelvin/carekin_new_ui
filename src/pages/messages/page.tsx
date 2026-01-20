import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import DeleteChatModal from './components/DeleteChatModal';
import SearchModal from '../home/components/SearchModal';
import { conversationsData } from '../../mocks/conversations';
import NewChatModal from './components/NewChatModal';
import { useRealtimeSubscriptions } from '../../hooks/useRealtimeSubscriptions';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

const MessagesPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  
  // Add CareKin Support conversation
  const careKinSupport = {
    id: 'carekin-support',
    name: 'CareKin Support',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20customer%20support%20representative%20smiling%20friendly%20headset%20microphone&width=200&height=200&seq=carekinsupport&orientation=squarish',
    lastMessage: 'Hi! How can we help you today?',
    timestamp: '9:00 AM',
    unread: 0,
    type: 'support',
    isCareKinSupport: true,
  };
  
  const [conversations, setConversations] = useState([careKinSupport, ...conversationsData]);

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
    onNewMessage: (message) => {
      console.log('New message received:', message);
      // Update conversation's last message and timestamp
      setConversations(prev => prev.map(conv => {
        if (conv.id === message.conversation_id) {
          return {
            ...conv,
            lastMessage: message.content,
            timestamp: new Date(message.created_at).toLocaleTimeString('en-US', { 
              hour: 'numeric', 
              minute: '2-digit' 
            }),
            unread: conv.unread + 1
          };
        }
        return conv;
      }));
    },
    onConversationUpdate: (conversation) => {
      console.log('Conversation updated:', conversation);
      // Update conversation in list
      setConversations(prev => {
        const exists = prev.find(c => c.id === conversation.id);
        if (exists) {
          return prev.map(c => c.id === conversation.id ? { ...c, ...conversation } : c);
        }
        return [conversation, ...prev];
      });
    }
  });

  const tabs = ['All', 'Kins', 'Groups', 'HCPs'];

  const getMoodColor = (mood: string) => {
    const colors: { [key: string]: string } = {
      'Happy': '#FDE047',
      'Grateful': '#34D399',
      'Hopeful': '#FBBF24',
      'Neutral': '#D4C5A9',
      'Worried': '#E6C35C',
      'Anxious': '#A78BFA',
      'Sad': '#60A5FA',
      'Frustrated': '#FF6347',
      'Angry': '#EF4444',
      'Overwhelmed': '#6B7280',
    };
    return colors[mood] || '#9CA3AF';
  };

  // Filter out conversations with no messages
  const filteredConversations = conversations.filter(conv => {
    if (!conv.lastMessage || conv.lastMessage.trim() === '') return false;
    if (activeTab === 'All') return true;
    if (activeTab === 'Kins') return conv.type === 'kin';
    if (activeTab === 'Groups') return conv.type === 'group';
    if (activeTab === 'HCPs') return conv.type === 'hcp';
    return true;
  });

  const handleLongPressStart = (conversation: any) => {
    const timer = setTimeout(() => {
      setSelectedConversation(conversation);
      setShowDeleteModal(true);
    }, 500);
    setLongPressTimer(timer);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleDeleteConversation = () => {
    if (selectedConversation) {
      setConversations(conversations.filter(c => c.id !== selectedConversation.id));
    }
    setShowDeleteModal(false);
    setSelectedConversation(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <TopHeader onSearchClick={() => setShowSearchModal(false)} />

      {/* Category Selector - ALIGNED TO FIT BAR */}
      <div 
        className="fixed left-0 right-0 bg-white z-30 px-4"
        style={{ 
          top: '44px',
          borderBottom: '1px solid #F3F5F7',
          paddingTop: '8px',
          paddingBottom: '8px'
        }}
      >
        <div 
          className="flex rounded-full w-full"
          style={{ backgroundColor: '#F5F5F5', padding: '4px' }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
              style={{
                backgroundColor: activeTab === tab ? '#003F7F' : 'transparent',
                color: activeTab === tab ? '#FFFFFF' : '#666666',
                padding: '6px 0'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Conversations List */}
      <div className="pt-28 px-4">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => navigate('/chat', { state: { conversation } })}
            onTouchStart={() => handleLongPressStart(conversation)}
            onTouchEnd={handleLongPressEnd}
            onMouseDown={() => handleLongPressStart(conversation)}
            onMouseUp={handleLongPressEnd}
            onMouseLeave={handleLongPressEnd}
            className="flex items-center gap-3 py-2.5 cursor-pointer active:bg-gray-50 transition-colors"
          >
            {/* Avatar with mood emoji or group icon */}
            <div className="relative flex-shrink-0">
              <img
                src={conversation.avatar}
                alt={conversation.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {conversation.mood && (
                <div 
                  className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2"
                  style={{ 
                    backgroundColor: '#FFFFFF',
                    borderColor: getMoodColor(conversation.mood.status),
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                  }}
                >
                  <span className="text-xs">{conversation.mood.emoji}</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <h3 className="text-sm font-semibold truncate" style={{ color: '#003F7F' }}>
                    {conversation.name}
                  </h3>
                  {/* CareKin Support Badge */}
                  {(conversation as any).isCareKinSupport && (
                    <span 
                      className="px-2 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 flex-shrink-0"
                      style={{ backgroundColor: '#D1FAE5', color: '#059669' }}
                    >
                      <i className="ri-headphone-line text-xs"></i>
                      CareKin Support
                    </span>
                  )}
                  {(conversation as any).isSeller && (
                    <span 
                      className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                      style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}
                    >
                      Seller
                    </span>
                  )}
                  {(conversation as any).isModerator && (
                    <span 
                      className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                      style={{ backgroundColor: '#E0F2FE', color: '#0284C7' }}
                    >
                      Moderator
                    </span>
                  )}
                  {/* Group Chat Indicator - Stacked Profile Photos */}
                  {(conversation as any).isGroupChat && (conversation as any).groupChatMembers && (
                    <div className="flex items-center px-2 py-0.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#F3F4F6' }}>
                      <div className="flex -space-x-2">
                        {(conversation as any).groupChatMembers.slice(0, 3).map((member: any, index: number) => (
                          <img
                            key={index}
                            src={member.avatar}
                            alt={member.name}
                            className="w-4 h-4 rounded-full border border-white object-cover"
                          />
                        ))}
                      </div>
                      {(conversation as any).groupChatMembers.length > 3 && (
                        <span className="ml-1 text-xs font-medium" style={{ color: '#6B7280' }}>
                          +{(conversation as any).groupChatMembers.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                  {conversation.timestamp}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 truncate flex-1">
                  {conversation.lastMessage}
                </p>
                {conversation.unread > 0 && (
                  <div 
                    className="flex-shrink-0 ml-2 min-w-[20px] h-5 rounded-full flex items-center justify-center px-1.5 animate-badge-pulse"
                    style={{ backgroundColor: '#FF1493' }}
                  >
                    <span className="text-white text-xs font-bold">
                      {conversation.unread}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Chat FAB */}
      <button
        onClick={() => setShowNewChatModal(true)}
        className="fixed bottom-24 right-4 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform z-40"
        style={{ 
          backgroundColor: '#003F7F',
          boxShadow: '0 4px 12px rgba(0,63,127,0.3)'
        }}
      >
        <i className="ri-chat-new-line text-white text-xl"></i>
      </button>

      <BottomNavigation />

      {showDeleteModal && selectedConversation && (
        <DeleteChatModal
          conversationName={selectedConversation.name}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedConversation(null);
          }}
          onDelete={handleDeleteConversation}
        />
      )}

      {showSearchModal && (
        <SearchModal onClose={() => setShowSearchModal(false)} />
      )}

      {/* New Chat Modal */}
      {showNewChatModal && (
        <NewChatModal onClose={() => setShowNewChatModal(false)} />
      )}

      <style>{`
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default MessagesPage;