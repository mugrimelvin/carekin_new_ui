import { memo, useState } from 'react';

interface Reaction {
  userId: string;
  emoji: string;
  userName: string;
}

interface ReplyTo {
  id: string;
  sender: string;
  text: string;
  media?: string;
  isDeleted?: boolean; // ADD THIS
}

interface CampaignContext {
  title: string;
  caption: string;
  type: string;
}

interface MessageBubbleProps {
  message: {
    id: string;
    sender: string;
    senderAvatar?: string;
    text: string;
    timestamp: string;
    isMe: boolean;
    sentAt: number;
    deliveryStatus?: 'sent' | 'delivered' | 'seen';
    reactions?: Reaction[];
    replyTo?: ReplyTo;
    isEdited?: boolean;
    media?: string;
    campaignContext?: CampaignContext;
    isModerator?: boolean;
  };
  isGroup: boolean;
  onReply: () => void;
  onReact: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onScrollToMessage: (id: string) => void;
  onShowReactionList: (reactions: Reaction[]) => void;
  onCampaignClick?: (context: CampaignContext) => void;
  isHighlighted: boolean;
  onLongPress?: () => void;
  currentUserReaction?: string;
  isLongPressed?: boolean;
}

const MessageBubble = memo(({
  message,
  isGroup,
  onReply,
  onReact,
  onEdit,
  onDelete,
  onScrollToMessage,
  onShowReactionList,
  onCampaignClick,
  isHighlighted,
  onLongPress,
  currentUserReaction,
  isLongPressed
}: MessageBubbleProps) => {
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const canEdit = () => {
    const timeDiff = Date.now() - message.sentAt;
    return message.isMe && timeDiff < 600000; // 10 minutes
  };

  const handleTouchStart = () => {
    const timer = setTimeout(() => {
      onLongPress?.();
    }, 500);
    setLongPressTimer(timer);
  };

  const handleTouchEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleTouchMove = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleMouseDown = () => {
    const timer = setTimeout(() => {
      onLongPress?.();
    }, 500);
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleMouseLeave = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  // Group reactions by emoji
  const groupedReactions = message.reactions?.reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = [];
    }
    acc[reaction.emoji].push(reaction);
    return acc;
  }, {} as Record<string, Reaction[]>);

  const reactionEntries = groupedReactions ? Object.entries(groupedReactions) : [];
  const totalReactionCount = message.reactions?.length || 0;

  // Determine border color for reply quote
  const getReplyBorderColor = () => {
    if (!message.replyTo) return '#60A5FA';
    
    // If this is MY message, always use pink
    if (message.isMe) {
      return '#FF1493';
    }
    
    // If this is someone else's message, use varied colors (NOT pink)
    const colors = ['#60A5FA', '#9333EA', '#F97316', '#10B981'];
    const hash = message.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  // Check if message exceeds 18 lines
  const messageLines = message.text.split('\n');
  const lineCount = messageLines.reduce((count, line) => {
    // Estimate lines based on character count (assuming ~40 chars per line)
    return count + Math.ceil(line.length / 40) || 1;
  }, 0);
  const exceedsLimit = lineCount > 18;
  const shouldTruncate = exceedsLimit && !isExpanded;

  // Get truncated text (approximately 18 lines worth of characters)
  const getTruncatedText = () => {
    const maxChars = 18 * 40; // Approximate 18 lines
    if (message.text.length <= maxChars) return message.text;
    return message.text.substring(0, maxChars);
  };

  return (
    <div className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}>
      {/* FIXED HIGHLIGHT WRAPPER - Now wraps around ENTIRE message like WhatsApp */}
      <div 
        id={`message-${message.id}`}
        className={`max-w-[75%] ${isHighlighted ? 'rounded-2xl p-1 transition-colors duration-200' : ''}`}
        style={{ backgroundColor: isHighlighted ? '#FFE5E5' : 'transparent' }}
      >

        {/* Campaign context card - ABOVE message bubble */}
        {message.campaignContext && message.media && (
          <div
            onClick={() => onCampaignClick?.(message.campaignContext!)}
            className="mb-2 bg-white border rounded-2xl p-1.5 cursor-pointer active:scale-[0.98] transition-transform"
            style={{ borderColor: '#E0E0E0' }}
          >
            <div className="flex items-center gap-1.5 mb-1.5 px-1">
              <span
                className="text-[9px] px-2 py-0.5 rounded-full font-semibold"
                style={{ backgroundColor: '#E6F7FF', color: '#2196F3' }}
              >
                📢 Regarding this ad
              </span>
            </div>
            <img
              alt="Campaign"
              className="w-full h-36 rounded-xl object-cover object-top mb-2"
              src={message.media}
            />
            <p className="text-xs font-medium px-2 pb-1.5 leading-relaxed line-clamp-2" style={{ color: '#333333' }}>
              {message.campaignContext.caption}
            </p>
          </div>
        )}

        {/* Regular image upload - NO campaign context */}
        {message.media && !message.campaignContext && !message.text && (
          <div
            onClick={() => {
              // Open full image view
              const modal = document.createElement('div');
              modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4';
              modal.onclick = () => modal.remove();
              modal.innerHTML = `
                <img src="${message.media}" class="max-w-full max-h-full object-contain" />
                <button class="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <i class="ri-close-line text-xl text-gray-900"></i>
                </button>
              `;
              document.body.appendChild(modal);
            }}
            className="mb-2 cursor-pointer active:scale-[0.98] transition-transform"
          >
            <img
              alt="Shared"
              className="w-64 rounded-xl object-cover object-top"
              src={message.media}
            />
          </div>
        )}

        {/* Message bubble - only show if there's text OR if there's media with text */}
        {(message.text || (message.media && !message.campaignContext && message.text)) && (
          <div className="relative">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchMove={handleTouchMove}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
              className={`px-2 py-1 ${message.campaignContext ? 'rounded-2xl rounded-tr-sm' : 'rounded-2xl'} ${
                message.isMe ? 'rounded-br-md' : 'rounded-bl-md'
              } ${isLongPressed ? 'transition-colors duration-200' : ''}`}
              style={{
                backgroundColor: isLongPressed ? '#FFE5E5' : (message.isMe ? '#1E3A5F' : '#F5F5F5'),
                color: message.isMe ? '#FFFFFF' : '#666666',
                marginTop: message.campaignContext ? '0px' : undefined,
              }}
            >
              {/* Reply quote inside bubble with photo thumbnail if replying to image */}
              {message.replyTo && (
                <div
                  onClick={() => !message.replyTo?.isDeleted && onScrollToMessage(message.replyTo!.id)}
                  className={`p-2 rounded-lg ${!message.replyTo.isDeleted ? 'cursor-pointer' : ''} mb-2`}
                  style={{
                    backgroundColor: '#F0F0F0',
                    borderLeft: `3px solid ${getReplyBorderColor()}`,
                    marginLeft: '-8px',
                    marginRight: '-8px',
                    marginTop: '-4px',
                  }}
                >
                  {/* Show "Deleted text" if original message was deleted */}
                  {message.replyTo.isDeleted ? (
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: message.isMe ? '#1E3A5F' : '#003F7F' }}>
                        {message.replyTo.sender}
                      </p>
                      <p className="text-[11px] italic" style={{ color: '#999999' }}>
                        Deleted text
                      </p>
                    </div>
                  ) : message.replyTo.media ? (
                    <div className="flex items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold mb-0.5" style={{ color: message.isMe ? '#1E3A5F' : '#003F7F' }}>
                          {message.replyTo.sender}
                        </p>
                        {message.replyTo.text ? (
                          <p className="text-[11px] line-clamp-2" style={{ color: '#666666' }}>
                            {message.replyTo.text.length > 60 ? message.replyTo.text.substring(0, 60) + '...' : message.replyTo.text}
                          </p>
                        ) : (
                          <p className="text-[11px] flex items-center gap-1" style={{ color: '#666666' }}>
                            <i className="ri-image-line"></i> Photo
                          </p>
                        )}
                      </div>
                      <img
                        src={message.replyTo.media}
                        alt="Reply"
                        className="w-12 h-12 rounded object-cover object-top flex-shrink-0"
                      />
                    </div>
                  ) : (
                    <>
                      <p className="text-xs font-semibold mb-1" style={{ color: message.isMe ? '#1E3A5F' : '#003F7F' }}>
                        {message.replyTo.sender}
                      </p>
                      <p className="text-[11px] line-clamp-2" style={{ color: '#666666' }}>
                        {message.replyTo.text.length > 80 ? message.replyTo.text.substring(0, 80) + '...' : message.replyTo.text}
                      </p>
                    </>
                  )}
                </div>
              )}

              {/* Image with text */}
              {message.media && !message.campaignContext && message.text && (
                <div
                  onClick={() => {
                    // Open full image view
                    const modal = document.createElement('div');
                    modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4';
                    modal.onclick = () => modal.remove();
                    modal.innerHTML = `
                      <img src="${message.media}" class="max-w-full max-h-full object-contain" />
                      <button class="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <i class="ri-close-line text-xl text-gray-900"></i>
                      </button>
                    `;
                    document.body.appendChild(modal);
                  }}
                  className="mb-2 cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <img
                    alt="Shared"
                    className="w-full rounded-lg object-cover object-top"
                    src={message.media}
                  />
                </div>
              )}

              <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                {shouldTruncate ? getTruncatedText() : message.text}
                {shouldTruncate && '... '}
                {shouldTruncate && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsExpanded(true);
                    }}
                    className="cursor-pointer font-semibold"
                    style={{ color: '#FF1493' }}
                  >
                    Read more
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Timestamp and Reactions Row BELOW bubble */}
        <div className={`flex items-center gap-1.5 mt-0.5 ${message.isMe ? 'justify-end' : 'justify-start'}`}>
          {/* For OTHER messages: Time (left) → Emoji badge (right) */}
          {/* For MY messages: Emoji badge (left) → Recycle icon → Edit icon → Time (right) */}
          
          {!message.isMe && (
            <span className="text-xs text-gray-400">{message.timestamp}</span>
          )}

          {/* Reactions Badge for MY messages (left side) - NO COUNT IF ONLY 1 REACTION */}
          {message.isMe && reactionEntries.length > 0 && (
            <div
              onClick={() => onShowReactionList(message.reactions!)}
              className={`inline-flex items-center gap-1 px-2 py-1 bg-white border border-gray-200 cursor-pointer active:scale-95 transition-all ${
                reactionEntries.length === 1 && totalReactionCount === 1 ? 'rounded-full w-6 h-6 justify-center p-0' : 'rounded-xl'
              }`}
              style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '24px', minWidth: reactionEntries.length === 1 && totalReactionCount === 1 ? '24px' : '40px' }}
            >
              {reactionEntries.length === 1 && totalReactionCount === 1 ? (
                <span className="text-sm">{reactionEntries[0][0]}</span>
              ) : reactionEntries.length === 1 && totalReactionCount > 1 ? (
                <>
                  <span className="text-sm">{reactionEntries[0][0]}</span>
                  <span className="text-xs text-gray-600 font-medium">{totalReactionCount}</span>
                </>
              ) : reactionEntries.length <= 3 ? (
                <>
                  {reactionEntries.map(([emoji, users], idx) => (
                    <span key={idx} className="flex items-center gap-0.5">
                      <span className="text-sm">{emoji}</span>
                      {users.length > 1 && <span className="text-xs text-gray-600 font-medium">{users.length}</span>}
                    </span>
                  ))}
                </>
              ) : (
                <>
                  <span className="text-sm">{reactionEntries[0][0]}</span>
                  <span className="text-sm">{reactionEntries[1][0]}</span>
                  <span className="text-xs text-gray-600 font-medium">{totalReactionCount}</span>
                </>
              )}
            </div>
          )}

          {/* Recycle icon - MOVED OUTSIDE bubble, next to edit icon */}
          {message.isEdited && (
            <div
              className="w-6 h-6 flex items-center justify-center"
              style={{ fontSize: '14px' }}
            >
              ♻️
            </div>
          )}

          {/* Edit icon - Round shape (24px circle) */}
          {canEdit() && (
            <button
              onClick={onEdit}
              className="w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center cursor-pointer shadow-sm active:scale-95 transition-transform"
              style={{ height: '24px', width: '24px' }}
            >
              <i className="ri-edit-line text-sm text-gray-600"></i>
            </button>
          )}

          {message.isMe && (
            <span className="text-xs text-gray-400">{message.timestamp}</span>
          )}

          {/* Reactions Badge for OTHER users (right side) - NO COUNT IF ONLY 1 REACTION */}
          {!message.isMe && reactionEntries.length > 0 && (
            <div
              onClick={() => onShowReactionList(message.reactions!)}
              className={`inline-flex items-center gap-1 px-2 py-1 bg-white border border-gray-200 cursor-pointer active:scale-95 transition-all ${
                reactionEntries.length === 1 && totalReactionCount === 1 ? 'rounded-full w-6 h-6 justify-center p-0' : 'rounded-xl'
              }`}
              style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '24px', minWidth: reactionEntries.length === 1 && totalReactionCount === 1 ? '24px' : '40px' }}
            >
              {reactionEntries.length === 1 && totalReactionCount === 1 ? (
                <span className="text-sm">{reactionEntries[0][0]}</span>
              ) : reactionEntries.length === 1 && totalReactionCount > 1 ? (
                <>
                  <span className="text-sm">{reactionEntries[0][0]}</span>
                  <span className="text-xs text-gray-600 font-medium">{totalReactionCount}</span>
                </>
              ) : reactionEntries.length <= 3 ? (
                <>
                  {reactionEntries.map(([emoji, users], idx) => (
                    <span key={idx} className="flex items-center gap-0.5">
                      <span className="text-sm">{emoji}</span>
                      {users.length > 1 && <span className="text-xs text-gray-600 font-medium">{users.length}</span>}
                    </span>
                  ))}
                </>
              ) : (
                <>
                  <span className="text-sm">{reactionEntries[0][0]}</span>
                  <span className="text-sm">{reactionEntries[1][0]}</span>
                  <span className="text-xs text-gray-600 font-medium">{totalReactionCount}</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Delivery status */}
        {message.isMe && !isGroup && message.deliveryStatus && (
          <p className="text-[10px] text-gray-400 text-right mt-0.5">
            {message.deliveryStatus === 'seen' ? 'Seen' : message.deliveryStatus === 'delivered' ? 'Delivered' : 'Sent'}
          </p>
        )}
      </div>
    </div>
  );
});

MessageBubble.displayName = 'MessageBubble';

export default MessageBubble;
