interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
      <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
        <i className="ri-error-warning-line text-xl text-red-600"></i>
      </div>
      <div className="flex-1">
        <p className="text-sm text-red-600 font-medium">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 text-sm text-red-600 font-semibold underline cursor-pointer"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
