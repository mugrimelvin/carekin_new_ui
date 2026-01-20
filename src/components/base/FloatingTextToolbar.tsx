
import { useState, useEffect, useRef } from 'react';

interface FloatingTextToolbarProps {
  targetRef: React.RefObject<HTMLTextAreaElement | HTMLInputElement>;
}

const FloatingTextToolbar = ({ targetRef }: FloatingTextToolbarProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [selectedText, setSelectedText] = useState('');
  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSelectionChange = () => {
      const target = targetRef.current;
      if (!target) return;

      const selection = window.getSelection();
      const selectedContent = selection?.toString() || '';

      // Check if selection is within our target element
      const isInTarget = target.contains(selection?.anchorNode || null);

      if (selectedContent && isInTarget && target === document.activeElement) {
        setSelectedText(selectedContent);
        setIsVisible(true);

        // Calculate position - position above the input field
        const targetRect = target.getBoundingClientRect();

        setPosition({
          top: targetRect.top - 60,
          left: targetRect.left + (targetRect.width / 2)
        });
      } else {
        setIsVisible(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setIsVisible(false);
      }
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [targetRef]);

  const handleAction = (action: string) => {
    const target = targetRef.current;
    if (!target) return;

    switch (action) {
      case 'search':
        window.open(`https://www.google.com/search?q=define:${encodeURIComponent(selectedText)}`, '_blank');
        break;
      case 'cut':
        document.execCommand('cut');
        break;
      case 'copy':
        document.execCommand('copy');
        break;
      case 'selectAll':
        target.select();
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({ text: selectedText }).catch(() => {});
        }
        break;
      case 'bold':
        document.execCommand('bold');
        break;
      case 'italic':
        document.execCommand('italic');
        break;
    }

    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      ref={toolbarRef}
      className="fixed z-[9999] rounded-full shadow-md flex items-center gap-1 px-2 py-1.5 animate-fadeIn"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        transform: 'translateX(-50%)',
        backgroundColor: '#E8E8E8',
        border: '1px solid #FFB6C1'
      }}
    >
      {/* G Search */}
      <button
        onClick={() => handleAction('search')}
        className="flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Google Search"
      >
        <span className="text-blue-500 font-bold text-sm">G</span>
        <span className="text-xs text-gray-800">Search</span>
      </button>

      {/* Cut */}
      <button
        onClick={() => handleAction('cut')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Cut"
      >
        <i className="ri-scissors-line text-base text-gray-800"></i>
      </button>

      {/* Copy */}
      <button
        onClick={() => handleAction('copy')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Copy"
      >
        <i className="ri-file-copy-line text-base text-gray-800"></i>
      </button>

      {/* Select All */}
      <button
        onClick={() => handleAction('selectAll')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Select All"
      >
        <i className="ri-check-double-line text-base text-gray-800"></i>
      </button>

      {/* Share */}
      <button
        onClick={() => handleAction('share')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Share"
      >
        <i className="ri-share-line text-base text-gray-800"></i>
      </button>

      {/* Bold */}
      <button
        onClick={() => handleAction('bold')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Bold"
      >
        <i className="ri-bold text-base text-gray-800"></i>
      </button>

      {/* Italic */}
      <button
        onClick={() => handleAction('italic')}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
        aria-label="Italic"
      >
        <i className="ri-italic text-base text-gray-800"></i>
      </button>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-50%) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FloatingTextToolbar;
