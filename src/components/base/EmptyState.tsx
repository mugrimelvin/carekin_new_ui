interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  iconColor?: string;
}

const EmptyState = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  iconColor = 'bg-gray-100',
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      <div className={`w-24 h-24 ${iconColor} rounded-full flex items-center justify-center mb-4`}>
        <i className={`${icon} text-5xl text-gray-400`}></i>
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-sm text-gray-500 mb-6 max-w-xs">{description}</p>}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="py-3 px-6 bg-secondary text-white rounded-full font-semibold shadow-lg cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
