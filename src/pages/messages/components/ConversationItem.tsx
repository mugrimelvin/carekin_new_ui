import { memo } from 'react';

interface ConversationItemProps {
  conversation: {
    id: string;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    unread: number;
    isGroup?: boolean;
    isHCP?: boolean;
    mood?: { emoji: string; status: string };
    isOnline?: boolean;
  };
  onClick: () => void;
  onLongPress: () => void;
}

const ConversationItem = memo(({ conversation, onClick, onLongPress }: ConversationItemProps) => {
  let longPressTimer: NodeJS.Timeout | null = null;

  const handleTouchStart = () => {
    longPressTimer = setTimeout(() => {
      onLongPress();
    }, 500);
  };

  const handleTouchEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    }
  };

  return (
    <div
      onClick={onClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="flex items-center gap-3 p-4 cursor-pointer active:scale-95 transition-transform"
      style={{ borderBottom: '1px solid #E0E0E0' }}
    >
      <div className="relative flex-shrink-0">
        <img
          alt={conversation.name}
          className="w-14 h-14 rounded-full object-cover object-top"
          src={conversation.avatar}
        />
        {conversation.isOnline && !conversation.isGroup && (
          <div
            className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
            style={{ backgroundColor: '#22C55E' }}
          />
        )}
        {conversation.mood && !conversation.isOnline && !conversation.isGroup && (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center bg-white border-2 border-gray-200">
            <span className="text-sm">{conversation.mood.emoji}</span>
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-sm font-bold truncate" style={{ color: '#1F2937' }}>
            {conversation.name}
          </h3>
          <span className="text-xs flex-shrink-0 ml-2" style={{ color: '#9CA3AF' }}>
            {conversation.timestamp}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm truncate flex-1" style={{ color: '#666666' }}>
            {conversation.lastMessage}
          </p>
          {conversation.unread > 0 && (
            <div
              className="ml-2 min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: '#FF1493' }}
            >
              <span className="text-xs font-bold text-white">{conversation.unread}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

ConversationItem.displayName = 'ConversationItem';

export default ConversationItem;
