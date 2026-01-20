import { memo } from 'react';

const QUICK_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '🙏', '🙋'];

interface QuickEmojiPickerProps {
  onSelect: (emoji: string) => void;
  onShowFull: () => void;
  onClose: () => void;
  currentUserReaction?: string;
}

const QuickEmojiPicker = memo(({ onSelect, onShowFull, onClose, currentUserReaction }: QuickEmojiPickerProps) => {
  return (
    <div
      className="fixed inset-0 z-60"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
    >
      <div
        className="absolute top-1/2 left-1/2 bg-white rounded-2xl shadow-2xl"
        style={{
          transform: 'translate(-50%, -50%)',
          padding: '12px 16px',
          width: 'auto',
          maxWidth: '90%',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          animation: 'fadeIn 150ms ease-in, scaleIn 150ms ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => onSelect(emoji)}
              className={`w-11 h-11 flex items-center justify-center text-2xl cursor-pointer rounded-xl transition-all active:scale-95 ${
                currentUserReaction === emoji ? 'bg-pink-100' : 'hover:bg-pink-50'
              }`}
            >
              {emoji}
            </button>
          ))}
          <button
            onClick={() => {
              onClose();
              onShowFull();
            }}
            className="w-11 h-11 flex items-center justify-center rounded-xl cursor-pointer active:scale-95 transition-all hover:bg-gray-100"
          >
            <i className="ri-add-circle-line text-3xl text-gray-600"></i>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: translate(-50%, -50%) scale(0.9); }
          to { transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </div>
  );
});

QuickEmojiPicker.displayName = 'QuickEmojiPicker';

export default QuickEmojiPicker;
