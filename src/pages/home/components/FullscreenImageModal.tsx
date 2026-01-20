import { useState } from 'react';

interface FullscreenImageModalProps {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}

const FullscreenImageModal = ({ images, initialIndex, onClose }: FullscreenImageModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.offsetWidth;
    const index = Math.round(scrollLeft / width);
    setCurrentIndex(index);
  };

  return (
    <div className="fixed inset-0 bg-black z-[70] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <button
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-close-line text-2xl text-white"></i>
        </button>
        {images.length > 1 && (
          <div className="px-3 py-1 rounded-full text-sm font-medium text-white" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
            {currentIndex + 1} / {images.length}
          </div>
        )}
        <div className="w-10"></div>
      </div>

      {/* Images */}
      <div className="flex-1 flex items-center">
        <div
          className="w-full overflow-x-auto flex snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onScroll={handleScroll}
        >
          <style>{`
            div::-webkit-scrollbar { display: none; }
          `}</style>
          {images.map((image, idx) => (
            <div key={idx} className="w-full flex-shrink-0 snap-start snap-always flex items-center justify-center">
              <img
                alt={`Image ${idx + 1}`}
                className="max-w-full max-h-full object-contain"
                src={image}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Indicators */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 p-4">
          {images.map((_, idx) => (
            <div
              key={idx}
              className="w-2 h-2 rounded-full transition-all"
              style={{
                backgroundColor: currentIndex === idx ? '#FF1493' : 'rgba(255,255,255,0.4)'
              }}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FullscreenImageModal;
