import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MessageBubble from '../messages/components/MessageBubble';
import QuickEmojiPicker from '../messages/components/QuickEmojiPicker';
import FullEmojiPicker from '../messages/components/FullEmojiPicker';
import GroupDetailsModal from '../messages/components/GroupDetailsModal';
import KinProfileModal from '../messages/components/KinProfileModal';
import ModeratorProfileModal from '../messages/components/ModeratorProfileModal';
import HCPWarningModal from '../messages/components/HCPWarningModal';
import DeleteMessageModal from '../messages/components/DeleteMessageModal';
import LeaveGroupModal from '../messages/components/LeaveGroupModal';
import InviteKinsModal from '../messages/components/InviteKinsModal';
import ShareGroupModal from '../messages/components/ShareGroupModal';
import ReactionDetailsModal from '../messages/components/ReactionDetailsModal';
import SuccessToast from '../messages/components/SuccessToast';
import FloatingTextToolbar from '../../components/base/FloatingTextToolbar';
import { chatMessagesData } from '../../mocks/chatMessages';
import { caregiversMessages } from '../../mocks/caregiversMessages';
import { scrollManager } from '../../utils/scrollManager';

interface ReplyTo {
  id: string;
  sender: string;
  text: string;
  media?: string;
}

interface Message {
  id: string;
  sender: string;
  senderAvatar?: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  sentAt: number;
  deliveryStatus?: 'sent' | 'delivered' | 'seen';
  reactions?: Array<{ userId: string; emoji: string; userName: string }>;
  replyTo?: { id: string; sender: string; text: string };
  isEdited?: boolean;
  media?: string;
  campaignContext?: { title: string; caption: string; type: string };
  isModerator?: boolean;
  timeline?: string;
  reportCount?: number;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messageRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const unreadLineRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number>(0);
  const swipeStartY = useRef<number>(0);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [showFloatingToolbar, setShowFloatingToolbar] = useState(false);
  const [toolbarPosition, setToolbarPosition] = useState({ top: 0, left: 0 });
  const [selectedText, setSelectedText] = useState('');
  const [hasRestoredScroll, setHasRestoredScroll] = useState(false);

  const conversation = location.state?.conversation;
  const startNewConversation = location.state?.startNewConversation;
  const campaignImage = location.state?.campaignImage;
  const campaignCaption = location.state?.campaignCaption;
  const campaignTitle = location.state?.taggedCampaign;
  const contextMessage = location.state?.context;

  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState<string>('');
  const [uploadedMedia, setUploadedMedia] = useState<string | null>(campaignImage || null);
  const [taggedCampaign, setTaggedCampaign] = useState<string | null>(campaignTitle || null);
  const [campaignData, setCampaignData] = useState<any>(location.state?.campaignData || null);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [editingMessage, setEditingMessage] = useState<Message | null>(null);
  const [showQuickEmoji, setShowQuickEmoji] = useState<string | null>(null);
  const [showFullEmoji, setShowFullEmoji] = useState<string | null>(null);
  const [showGroupDetails, setShowGroupDetails] = useState<boolean>(false);
  const [showKinProfile, setShowKinProfile] = useState<boolean>(false);
  const [showHCPWarning, setShowHCPWarning] = useState<boolean>(false);
  const [showDeleteMessage, setShowDeleteMessage] = useState<Message | null>(null);
  const [showLeaveGroup, setShowLeaveGroup] = useState<boolean>(false);
  const [showInviteKins, setShowInviteKins] = useState<boolean>(false);
  const [showShareGroup, setShowShareGroup] = useState<boolean>(false);
  const [showReactionList, setShowReactionList] = useState<any[] | null>(null);
  const [highlightedMessage, setHighlightedMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [swipingMessageId, setSwipingMessageId] = useState<string | null>(null);
  const [swipeOffset, setSwipeOffset] = useState<number>(0);
  const [longPressMessageId, setLongPressMessageId] = useState<string | null>(null);
  const [showCampaignDetail, setShowCampaignDetail] = useState<any>(null);
  const [highlightedMessageId, setHighlightedMessageId] = useState<string | null>(null);
  const [showRenameModal, setShowRenameModal] = useState<boolean>(false);
  const [groupChatName, setGroupChatName] = useState<string>('');
  const [lastReadMessageIndex, setLastReadMessageIndex] = useState<number>(0);

  useEffect(() => {
    if (!conversation && !startNewConversation) {
      navigate('/messages');
      return;
    }

    // Show HCP warning for first message to HCP
    if (conversation?.isHCP && startNewConversation) {
      setShowHCPWarning(true);
    }

    // Load messages from mock data
    if (conversation?.id && chatMessagesData[conversation.id]) {
      const loadedMessages = chatMessagesData[conversation.id];
      setMessages(loadedMessages);
      // Set last read message index (simulate unread messages based on conversation.unread)
      const unreadCount = conversation.unread || 0;
      setLastReadMessageIndex(Math.max(0, loadedMessages.length - unreadCount - 1));
    }

    // Handle campaign inquiry - DO NOT pre-fill text, keep messageText empty
    if (campaignTitle && campaignImage) {
      setTaggedCampaign(campaignTitle);
      setUploadedMedia(campaignImage);
      setMessageText(''); // Explicitly keep empty
    }
  }, [conversation, navigate, startNewConversation]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Scroll to unread line or restore position
  useEffect(() => {
    if (!conversation?.id || hasRestoredScroll || messages.length === 0) return;

    const unreadCount = conversation.unread || 0;
    
    if (unreadCount > 0 && unreadLineRef.current) {
      // Scroll to unread line if there are unread messages
      setTimeout(() => {
        unreadLineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setHasRestoredScroll(true);
      }, 100);
    } else {
      // No unread messages - scroll to bottom for new chats or restore position
      const savedPosition = scrollManager.getChatScroll(conversation.id);
      
      if (savedPosition !== null && messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop = savedPosition;
        setHasRestoredScroll(true);
      } else {
        scrollToBottom();
        setHasRestoredScroll(true);
      }
    }
  }, [conversation?.id, messages, hasRestoredScroll]);

  // Save scroll position when user scrolls
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || !conversation?.id) return;

    const handleScroll = () => {
      scrollManager.saveChatScroll(conversation.id, container.scrollTop);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [conversation?.id]);

  // Clear scroll position when leaving chat
  useEffect(() => {
    return () => {
      if (conversation?.id) {
        const container = messagesContainerRef.current;
        if (container) {
          scrollManager.saveChatScroll(conversation.id, container.scrollTop);
        }
      }
    };
  }, [conversation?.id]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [messageText]);

  const handleSendMessage = () => {
    if (!messageText.trim() && !uploadedMedia) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      sender: 'You',
      text: messageText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      isMe: true,
      sentAt: Date.now(),
      deliveryStatus: 'sent',
      timeline: 'Today',
      ...(replyingTo && {
        replyTo: {
          id: replyingTo.id,
          sender: replyingTo.sender,
          text: replyingTo.text,
          media: replyingTo.media // ADD THIS LINE
        }
      }),
      ...(uploadedMedia && {
        media: uploadedMedia
      }),
      ...(taggedCampaign && uploadedMedia && {
        campaignContext: {
          title: taggedCampaign,
          caption: campaignCaption || taggedCampaign,
          type: campaignData?.type || 'campaign'
        }
      })
    };

    if (editingMessage) {
      setMessages(messages.map(msg =>
        msg.id === editingMessage.id
          ? { ...msg, text: messageText, isEdited: true }
          : msg
      ));
      setEditingMessage(null);
    } else {
      setMessages([...messages, newMessage]);

      // Simulate delivery status updates for 1-on-1
      if (!conversation?.isGroup) {
        setTimeout(() => {
          setMessages(prev => prev.map(msg =>
            msg.id === newMessage.id ? { ...msg, deliveryStatus: 'delivered' } : msg
          ));
        }, 1000);

        setTimeout(() => {
          setMessages(prev => prev.map(msg =>
            msg.id === newMessage.id ? { ...msg, deliveryStatus: 'seen' } : msg
          ));
        }, 3000);
      }
    }

    setMessageText('');
    setUploadedMedia(null);
    setTaggedCampaign(null);
    setCampaignData(null);
    setReplyingTo(null);
  };

  const handleReaction = (messageId: string, emoji: string) => {
    setMessages(messages.map(msg => {
      if (msg.id === messageId) {
        const reactions = msg.reactions || [];
        const existingReaction = reactions.find(r => r.userId === 'currentUser');
        
        if (existingReaction) {
          // Update existing reaction
          if (existingReaction.emoji === emoji) {
            // Remove reaction if same emoji clicked
            return {
              ...msg,
              reactions: reactions.filter(r => r.userId !== 'currentUser')
            };
          } else {
            // Change reaction
            return {
              ...msg,
              reactions: reactions.map(r =>
                r.userId === 'currentUser' ? { ...r, emoji } : r
              )
            };
          }
        } else {
          // Add new reaction
          return {
            ...msg,
            reactions: [...reactions, { userId: 'currentUser', emoji, userName: 'You' }]
          };
        }
      }
      return msg;
    }));
  };

  const handleLongPress = (messageId: string) => {
    setLongPressMessageId(messageId);
    setShowQuickEmoji(messageId);
  };

  const scrollToMessage = (messageId: string) => {
    const element = document.getElementById(`message-${messageId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedMessageId(messageId);
      
      // Add pink highlight animation
      element.style.backgroundColor = '#FFE5E5';
      setTimeout(() => {
        element.style.backgroundColor = '';
        setHighlightedMessageId(null);
      }, 1500);
    }
  };

  // Handle scroll to detect if user is at bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle text selection in textarea
  const handleTextSelect = () => {
    if (!textareaRef.current) return;

    const selection = window.getSelection();
    const selectedText = selection?.toString() || '';

    if (selectedText.length > 0) {
      const rect = textareaRef.current.getBoundingClientRect();
      setToolbarPosition({
        top: rect.top - 60,
        left: rect.left + rect.width / 2
      });
      setSelectedText(selectedText);
      setShowFloatingToolbar(true);
    } else {
      setShowFloatingToolbar(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedMedia(url);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Swipe handlers
  const handleTouchStart = (e: React.TouchEvent, messageId: string) => {
    swipeStartX.current = e.touches[0].clientX;
    swipeStartY.current = e.touches[0].clientY;
    setSwipingMessageId(messageId);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!swipingMessageId) return;
    
    const deltaX = e.touches[0].clientX - swipeStartX.current;
    const deltaY = Math.abs(e.touches[0].clientY - swipeStartY.current);
    
    // Only swipe if horizontal movement is greater than vertical
    if (Math.abs(deltaX) > deltaY) {
      setSwipeOffset(deltaX);
    }
  };

  const handleTouchEnd = () => {
    if (!swipingMessageId) return;

    const message = messages.find(m => m.id === swipingMessageId);
    
    // Swipe right to reply (threshold: 50px)
    if (swipeOffset > 50) {
      setReplyingTo(message || null);
    }
    
    // Swipe left to delete (threshold: -50px)
    if (swipeOffset < -50 && message) {
      setShowDeleteMessage(message);
    }

    setSwipingMessageId(null);
    setSwipeOffset(0);
  };

  // Get current user's reaction for a message
  const getCurrentUserReaction = (messageId: string): string | undefined => {
    const message = messages.find(m => m.id === messageId);
    return message?.reactions?.find(r => r.userId === 'currentUser')?.emoji;
  };

  // Group timelines
  const groupedMessages = messages.reduce((acc, msg) => {
    const timeline = msg.timeline || 'Today';
    if (!acc[timeline]) {
      acc[timeline] = [];
    }
    acc[timeline].push(msg);
    return acc;
  }, {} as Record<string, Message[]>);

  if (!conversation && !startNewConversation) return null;

  const handleProfileClick = () => {
    // Only allow profile click for Support Groups and individual chats
    // Group Chats should NOT open any modal
    if ((conversation as any)?.isGroupChat) {
      return; // Do nothing for Group Chats
    }
    
    if (conversation?.type === 'group') {
      setShowGroupDetails(true);
    } else {
      setShowKinProfile(true);
    }
  };

  // Get display name for header
  const getHeaderName = () => {
    if ((conversation as any)?.isGroupChat && (conversation as any)?.members) {
      // If custom name exists, use it; otherwise show member names
      if (groupChatName) {
        return groupChatName;
      }
      const memberNames = (conversation as any).members.map((m: any) => m.name).join(', ');
      return memberNames;
    }
    return conversation?.name || 'New Chat';
  };

  // Get member count for Group Chats
  const getGroupChatMemberCount = () => {
    if ((conversation as any)?.isGroupChat && (conversation as any)?.members) {
      return (conversation as any).members.length;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-40 flex items-center px-4"
        style={{ 
          height: '44px',
          borderBottom: '1px solid #F3F5F7'
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="w-6 h-6 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-xl" style={{ color: '#003F7F' }}></i>
        </button>

        <div 
          className={`flex-1 flex items-center gap-2 ml-3 ${(conversation as any)?.isGroupChat ? '' : 'cursor-pointer active:opacity-70'} transition-opacity`}
          onClick={handleProfileClick}
        >
          <img
            alt={conversation?.name || 'New Chat'}
            className="w-10 h-10 rounded-full object-cover object-top"
            src={conversation?.avatar || 'https://readdy.ai/api/search-image?query=default%20user%20avatar%20icon%20simple%20clean%20design&width=200&height=200&seq=default&orientation=squarish'}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold truncate" style={{ color: '#003F7F' }}>
                {getHeaderName()}
              </h2>
              {(conversation as any)?.isSeller && (
                <span 
                  className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                  style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}
                >
                  Seller
                </span>
              )}
              {(conversation as any)?.isModerator && (
                <span 
                  className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
                  style={{ backgroundColor: '#E0F2FE', color: '#0284C7' }}
                >
                  Moderator
                </span>
              )}
            </div>
            {/* Show Kin count for Group Chats */}
            {(conversation as any)?.isGroupChat && getGroupChatMemberCount() && (
              <p className="text-xs text-gray-500">
                {getGroupChatMemberCount()} Kins in chat
              </p>
            )}
            {/* Show member count for Support Groups */}
            {conversation?.isGroup && !(conversation as any)?.isGroupChat && (
              <p className="text-xs text-gray-500">
                {conversation.groupDetails?.members} members
              </p>
            )}
            {!conversation?.isGroup && !conversation?.isHCP && !(conversation as any)?.isGroupChat && (
              <p className="text-xs text-gray-500">Online</p>
            )}
          </div>
        </div>

        {/* Pencil icon for Group Chats */}
        {(conversation as any)?.isGroupChat && (
          <button
            onClick={() => setShowRenameModal(true)}
            className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform ml-2"
          >
            <i className="ri-pencil-line text-lg" style={{ color: '#003F7F' }}></i>
          </button>
        )}
      </div>

      {/* Messages */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4"
        style={{ paddingTop: '60px', paddingBottom: '140px' }}
      >
        {Object.entries(groupedMessages).map(([timeline, timelineMessages]) => (
          <div key={timeline}>
            {/* Timeline marker */}
            <div className="flex items-center justify-center mb-4">
              <div className="px-3 py-1 bg-gray-100 rounded-full shadow-sm">
                <span className="text-xs text-gray-500">{timeline}</span>
              </div>
            </div>

            {/* Messages for this timeline */}
            <div className="space-y-4 mb-6">
              {timelineMessages.map((msg, index) => {
                const globalIndex = messages.findIndex(m => m.id === msg.id);
                const showUnreadLine = globalIndex === lastReadMessageIndex + 1 && !msg.isMe;
                const unreadCount = messages.length - lastReadMessageIndex - 1;
                
                return (
                  <div key={msg.id}>
                    {/* Unread separator line with count */}
                    {showUnreadLine && (
                      <div ref={unreadLineRef} className="flex items-center gap-3 my-4">
                        <div className="flex-1 h-px" style={{ backgroundColor: '#FF1493' }}></div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap" style={{ backgroundColor: '#FFF0F8', color: '#FF1493' }}>
                          {unreadCount} unread
                        </span>
                        <div className="flex-1 h-px" style={{ backgroundColor: '#FF1493' }}></div>
                      </div>
                    )}

                    {/* Group sender info */}
                    {conversation?.isGroup && !msg.isMe && (
                      <div className="flex items-center gap-2 mb-1 ml-1">
                        <img
                          alt={msg.sender}
                          className="w-8 h-8 rounded-full object-cover object-top"
                          src={msg.senderAvatar}
                        />
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-900">{msg.sender}</span>
                          {msg.isModerator && (
                            <span
                              className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                              style={{ backgroundColor: '#FFF0F8', color: '#FF1493' }}
                            >
                              Moderator
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div
                      ref={(el) => { messageRefs.current[msg.id] = el; }}
                      onTouchStart={(e) => handleTouchStart(e, msg.id)}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                      style={{
                        transform: swipingMessageId === msg.id ? `translateX(${swipeOffset}px)` : 'none',
                        transition: swipingMessageId === msg.id ? 'none' : 'transform 0.2s ease'
                      }}
                    >
                      <MessageBubble
                        message={msg}
                        isGroup={conversation?.isGroup || false}
                        onReply={() => setReplyingTo(msg)}
                        onReact={() => setShowQuickEmoji(msg.id)}
                        onEdit={() => {
                          setEditingMessage(msg);
                          setMessageText(msg.text);
                        }}
                        onDelete={() => setShowDeleteMessage(msg)}
                        onScrollToMessage={scrollToMessage}
                        onShowReactionList={(reactions) => setShowReactionList(reactions)}
                        onCampaignClick={(campaign) => {
                          // Open campaign detail modal with full data
                          setShowCampaignDetail({
                            image: msg.media,
                            title: campaign.title,
                            caption: campaign.caption,
                            originalData: msg.campaignContext
                          });
                        }}
                        isHighlighted={highlightedMessageId === msg.id}
                        onLongPress={() => handleLongPress(msg.id)}
                        currentUserReaction={getCurrentUserReaction(msg.id)}
                        isLongPressed={longPressMessageId === msg.id}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Scroll Button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className="fixed right-6 z-40 w-12 h-12 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 cursor-pointer active:scale-95"
          style={{
            bottom: '180px',
            backgroundColor: '#E8E8E8',
            border: '2px solid #4A90E2'
          }}
          aria-label="Scroll to bottom"
        >
          <i className="ri-arrow-down-double-line text-xl" style={{ color: '#4A90E2' }}></i>
        </button>
      )}

      {/* Message Input */}
      <div className="fixed left-0 right-0 bg-white border-t border-gray-200 z-40" style={{ bottom: '64px' }}>
        {/* FloatingTextToolbar - INTEGRATED */}
        <FloatingTextToolbar targetRef={textareaRef} />

        {/* Reply indicator - UPDATED WITH IMAGE THUMBNAIL */}
        {replyingTo && (
          <div className="mx-4 mt-3 mb-2 p-2 rounded-lg flex items-start justify-between" style={{ backgroundColor: '#F0F0F0', borderLeft: `3px solid ${replyingTo.isMe ? '#FF1493' : '#60A5FA'}` }}>
            {/* WhatsApp-style: Text on left, image on right */}
            <div className="flex-1 min-w-0 flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold mb-1" style={{ color: '#003F7F' }}>
                  Replying to {replyingTo.sender}
                </p>
                {replyingTo.text ? (
                  <p className="text-xs text-gray-600 truncate">{replyingTo.text}</p>
                ) : replyingTo.media ? (
                  <p className="text-xs text-gray-600 flex items-center gap-1">
                    <i className="ri-image-line"></i> Photo
                  </p>
                ) : null}
              </div>
              {/* Show image thumbnail on the RIGHT if replying to image */}
              {replyingTo.media && (
                <img
                  src={replyingTo.media}
                  alt="Reply"
                  className="w-10 h-10 rounded object-cover object-top flex-shrink-0"
                />
              )}
            </div>
            <button
              onClick={() => setReplyingTo(null)}
              className="ml-2 w-6 h-6 flex items-center justify-center cursor-pointer flex-shrink-0"
            >
              <i className="ri-close-line text-lg text-gray-600"></i>
            </button>
          </div>
        )}

        {/* Edit indicator */}
        {editingMessage && (
          <div className="mx-4 mt-2 mb-2 p-2 border-l-4 rounded-lg flex items-center justify-between" style={{ backgroundColor: '#FFF0F8', borderLeftColor: '#FF1493' }}>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold" style={{ color: '#FF1493' }}>
                Editing message
              </p>
              <p className="text-xs text-gray-600 truncate">{editingMessage.text}</p>
            </div>
            <button
              onClick={() => {
                setEditingMessage(null);
                setMessageText('');
              }}
              className="ml-2 w-6 h-6 flex items-center justify-center cursor-pointer"
            >
              <i className="ri-close-line text-lg text-gray-600"></i>
            </button>
          </div>
        )}

        {/* Tagged campaign snippet */}
        {taggedCampaign && uploadedMedia && (
          <div className="mx-4 mt-3 mb-0 p-3 rounded-t-xl border-b" style={{ backgroundColor: '#E6F7FF', borderBottomColor: '#E0E0E0' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-600">📢 Inquiring about:</span>
              <button
                onClick={() => {
                  setTaggedCampaign(null);
                  setUploadedMedia(null);
                  setCampaignData(null);
                }}
                className="w-5 h-5 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <i className="ri-close-line text-base text-gray-600"></i>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <img
                alt="Campaign"
                className="w-12 h-12 rounded-lg object-cover object-top"
                src={uploadedMedia}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate" style={{ textAlign: 'justify' }}>{taggedCampaign}</p>
                {campaignCaption && (
                  <p className="text-[11px] text-gray-600 line-clamp-2" style={{ textAlign: 'justify' }}>{campaignCaption}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Media preview - for regular image uploads */}
        {uploadedMedia && !taggedCampaign && (
          <div className="mx-4 mt-2 mb-2 relative inline-block">
            <img
              alt="Upload"
              className="w-32 h-32 rounded-lg object-cover object-top"
              src={uploadedMedia}
            />
            <button
              onClick={() => setUploadedMedia(null)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center cursor-pointer"
            >
              <i className="ri-close-line text-sm text-white"></i>
            </button>
          </div>
        )}

        {/* Input row */}
        <div className="flex items-end gap-3 px-4 py-4">
          <label className="cursor-pointer">
            <div className="w-9 h-9 flex items-center justify-center">
              <i className="ri-image-line text-xl text-gray-400"></i>
            </div>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>

          <textarea
            ref={textareaRef}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 px-4 border border-gray-200 rounded-2xl text-sm resize-none scrollbar-hide focus:outline-none"
            style={{ minHeight: '40px', maxHeight: '120px', paddingTop: '10px', paddingBottom: '10px', lineHeight: '20px' }}
            rows={1}
            onSelect={handleTextSelect}
            onBlur={() => setTimeout(() => setShowFloatingToolbar(false), 200)}
          />

          <button
            onClick={handleSendMessage}
            disabled={!messageText.trim() && !uploadedMedia}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 cursor-pointer active:scale-95 transition-all disabled:cursor-not-allowed"
            style={{
              backgroundColor: messageText.trim() || uploadedMedia ? '#FF1493' : '#CCCCCC'
            }}
          >
            <i className={`${editingMessage ? 'ri-check-line' : 'ri-send-plane-fill'} text-lg text-white`}></i>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 z-40">
        <div className="grid grid-cols-5 h-full">
          <button
            onClick={() => navigate('/')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-home-5-line text-lg text-gray-400"></i>
            <span className="text-xs text-gray-400">Home</span>
          </button>
          <button
            onClick={() => navigate('/community')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-group-line text-lg text-gray-400"></i>
            <span className="text-xs text-gray-400">Community</span>
          </button>
          <button
            onClick={() => navigate('/create-post')}
            className="flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FF1493' }}>
              <i className="ri-add-line text-3xl text-white"></i>
            </div>
          </button>
          <button
            onClick={() => navigate('/messages')}
            className="flex flex-col items-center justify-center gap-0.5"
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFF0F8' }}>
              <i className="ri-message-3-fill text-lg" style={{ color: '#003F7F' }}></i>
            </div>
            <span className="text-xs font-semibold" style={{ color: '#003F7F' }}>Messages</span>
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center justify-center gap-0.5 cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-user-line text-lg text-gray-400"></i>
            <span className="text-xs text-gray-400">Profile</span>
          </button>
        </div>
      </div>

      {/* Modals */}
      {showQuickEmoji && longPressMessageId === showQuickEmoji && (
        <QuickEmojiPicker
          onSelect={(emoji) => {
            handleReaction(showQuickEmoji, emoji);
            setShowQuickEmoji(null);
            setLongPressMessageId(null);
          }}
          onShowFull={() => {
            setShowFullEmoji(showQuickEmoji);
          }}
          onClose={() => {
            setShowQuickEmoji(null);
            setLongPressMessageId(null);
          }}
          currentUserReaction={showQuickEmoji ? getCurrentUserReaction(showQuickEmoji) : undefined}
        />
      )}

      {showFullEmoji && (
        <FullEmojiPicker
          onSelect={(emoji) => {
            handleReaction(showFullEmoji, emoji);
            setShowFullEmoji(null);
            setShowQuickEmoji(null);
            setLongPressMessageId(null);
          }}
          onClose={() => setShowFullEmoji(null)}
          currentUserReaction={showFullEmoji ? getCurrentUserReaction(showFullEmoji) : undefined}
        />
      )}

      {showGroupDetails && conversation && (
        <GroupDetailsModal
          group={{
            ...conversation,
            moderator: {
              name: 'Nancy Wilson',
              avatar: 'https://readdy.ai/api/search-image?query=professional%20healthcare%20moderator%20portrait%20friendly%20approachable%20person%20smiling%20warmly&width=100&height=100&seq=mod-avatar&orientation=squarish'
            }
          }}
          onClose={() => setShowGroupDetails(false)}
        />
      )}

      {showKinProfile && conversation && (
        <KinProfileModal
          kin={{
            name: conversation.name,
            avatar: conversation.avatar,
            bio: 'Living with diabetes and passionate about health and wellness. Love connecting with others on similar journeys.',
            location: 'Nairobi, Kenya',
            healthJourney: {
              yearDiagnosed: '2018',
              currentStatus: 'Managing well with lifestyle changes'
            },
            hobbies: ['Walking', 'Cooking', 'Reading', 'Photography'],
            mutualKins: 8,
            groups: 3
          }}
          onClose={() => setShowKinProfile(false)}
        />
      )}

      {showHCPWarning && (
        <HCPWarningModal onConfirm={() => setShowHCPWarning(false)} />
      )}

      {showDeleteMessage && (
        <DeleteMessageModal
          isOwnMessage={showDeleteMessage.isMe}
          onDeleteForMe={() => {
            setMessages(messages.filter(m => m.id !== showDeleteMessage.id));
            setShowDeleteMessage(null);
            setToast('Message deleted');
          }}
          onDeleteForEveryone={
            showDeleteMessage.isMe
              ? () => {
                  setMessages(messages.filter(m => m.id !== showDeleteMessage.id));
                  setShowDeleteMessage(null);
                  setToast('Message deleted for everyone');
                }
              : undefined
          }
          onClose={() => setShowDeleteMessage(null)}
        />
      )}

      {showLeaveGroup && (
        <LeaveGroupModal
          groupName={conversation?.name || ''}
          onConfirm={() => {
            setToast('Left group');
            setTimeout(() => navigate('/messages'), 500);
          }}
          onClose={() => setShowLeaveGroup(false)}
        />
      )}

      {showInviteKins && (
        <InviteKinsModal
          onConfirm={() => {
            setShowInviteKins(false);
            setToast('Invitations sent');
          }}
          onClose={() => setShowInviteKins(false)}
        />
      )}

      {showShareGroup && (
        <ShareGroupModal
          onShareWithKins={() => {
            setShowShareGroup(false);
            setToast('Shared with kins');
          }}
          onCopyLink={() => {
            setShowShareGroup(false);
            setToast('Link copied');
          }}
          onShareOutside={() => {
            setShowShareGroup(false);
            setToast('Share link created');
          }}
          onClose={() => setShowShareGroup(false)}
        />
      )}

      {showReactionList && (
        <ReactionDetailsModal
          reactions={showReactionList}
          onClose={() => setShowReactionList(null)}
        />
      )}

      {/* Campaign Detail Modal */}
      {showCampaignDetail && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowCampaignDetail(null)}
        >
          <div 
            className="bg-white rounded-3xl w-full max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                alt="Campaign"
                className="w-full h-64 object-cover object-top"
                src={showCampaignDetail.image}
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-2" style={{ color: '#003F7F' }}>
                {showCampaignDetail.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666', textAlign: 'justify' }}>
                {showCampaignDetail.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Rename Group Chat Modal */}
      {showRenameModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
          onClick={() => setShowRenameModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>
              Rename Group Chat
            </h2>
            <input
              type="text"
              value={groupChatName}
              onChange={(e) => setGroupChatName(e.target.value)}
              placeholder="Enter group chat name"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-pink-500 mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowRenameModal(false)}
                className="flex-1 py-3 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer active:scale-95 transition-transform"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowRenameModal(false);
                  setToast('Group chat renamed');
                }}
                className="flex-1 py-3 rounded-full text-white font-medium cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#FF1493' }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <SuccessToast message={toast} onClose={() => setToast(null)} />}

      <style>{`
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
