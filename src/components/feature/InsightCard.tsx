
import { useState } from 'react';

interface InsightCardProps {
  type: 'pattern' | 'behavioral' | 'recommendation' | 'achievement' | 'warning' | 'comparative';
  title: string;
  description: string;
  visualization?: React.ReactNode;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
  onDismiss?: () => void;
  onFeedback?: (helpful: boolean) => void;
}

export default function InsightCard({
  type,
  title,
  description,
  visualization,
  actionButton,
  onDismiss,
  onFeedback
}: InsightCardProps) {
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const getIcon = () => {
    switch (type) {
      case 'pattern':
        return '📊';
      case 'behavioral':
        return '🧠';
      case 'recommendation':
        return '💡';
      case 'achievement':
        return '🏆';
      case 'warning':
        return '⚠️';
      case 'comparative':
        return '👥';
      default:
        return '💡';
    }
  };

  const handleFeedback = (helpful: boolean) => {
    setFeedbackGiven(true);
    onFeedback?.(helpful);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm relative max-w-[340px] w-full">
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <i className="ri-close-line text-lg"></i>
        </button>
      )}

      <div className="flex flex-col gap-3">
        <div className="w-16 h-16 flex items-center justify-center text-5xl">
          {getIcon()}
        </div>

        <h3 className="text-base font-semibold text-black leading-tight line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
          {description}
        </p>

        {visualization && (
          <div className="mt-2">
            {visualization}
          </div>
        )}

        {actionButton && (
          <button
            onClick={actionButton.onClick}
            className="mt-2 w-full py-2.5 px-4 bg-[#FF1493] text-white text-sm font-medium rounded-lg hover:bg-[#E01180] transition-colors cursor-pointer whitespace-nowrap"
          >
            {actionButton.label}
          </button>
        )}

        {onFeedback && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-500">Was this insight helpful?</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleFeedback(true)}
                disabled={feedbackGiven}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  feedbackGiven ? 'bg-gray-100 text-gray-400' : 'hover:bg-green-50 text-gray-600 hover:text-green-600'
                }`}
              >
                <i className="ri-thumb-up-line text-base"></i>
              </button>
              <button
                onClick={() => handleFeedback(false)}
                disabled={feedbackGiven}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  feedbackGiven ? 'bg-gray-100 text-gray-400' : 'hover:bg-red-50 text-gray-600 hover:text-red-600'
                }`}
              >
                <i className="ri-thumb-down-line text-base"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
