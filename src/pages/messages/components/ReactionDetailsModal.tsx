import { memo } from 'react';

interface Reaction {
  userId: string;
  emoji: string;
  userName: string;
}

interface ReactionDetailsModalProps {
  reactions: Reaction[];
  onClose: () => void;
}

const ReactionDetailsModal = memo(({ reactions, onClose }: ReactionDetailsModalProps) => {
  // Group reactions by emoji
  const groupedReactions = reactions.reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = [];
    }
    acc[reaction.emoji].push(reaction);
    return acc;
  }, {} as Record<string, Reaction[]>);

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-end"
      onClick={onClose}
      style={{ animation: 'fadeIn 200ms ease-in' }}
    >
      <div
        className="w-full bg-white rounded-t-3xl p-6 shadow-xl"
        style={{ maxHeight: '60vh', animation: 'slideUp 300ms ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold mb-4" style={{ color: '#003F7F' }}>
          Reactions
        </h2>
        <div className="overflow-y-auto scrollbar-hide" style={{ maxHeight: 'calc(60vh - 120px)' }}>
          {Object.entries(groupedReactions).map(([emoji, users]) => (
            <div key={emoji}>
              {users.map((user, idx) => (
                <div key={idx} className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                    <span className="text-sm font-medium">{user.userName}</span>
                  </div>
                  <span className="text-2xl">{emoji}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          className="w-full mt-4 py-3 border border-gray-300 rounded-full text-gray-700 font-medium cursor-pointer active:scale-95 transition-transform"
        >
          Close
        </button>
      </div>
    </div>
  );
});

ReactionDetailsModal.displayName = 'ReactionDetailsModal';

export default ReactionDetailsModal;
