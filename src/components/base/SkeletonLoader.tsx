interface SkeletonLoaderProps {
  type?: 'post' | 'message' | 'product' | 'profile';
  count?: number;
}

const SkeletonLoader = ({ type = 'post', count = 3 }: SkeletonLoaderProps) => {
  const renderPostSkeleton = () => (
    <div className="bg-white rounded-3xl shadow-sm p-3 mb-4 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 bg-gray-200 rounded-full"></div>
        <div className="flex-1">
          <div className="h-3 bg-gray-200 rounded w-24 mb-2"></div>
          <div className="h-2 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
      <div className="h-56 bg-gray-200 rounded-2xl mb-3"></div>
      <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
    </div>
  );

  const renderMessageSkeleton = () => (
    <div className="flex items-center gap-3 p-3 mb-2 animate-pulse">
      <div className="w-14 h-14 bg-gray-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-3 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-48"></div>
      </div>
    </div>
  );

  const renderProductSkeleton = () => (
    <div className="animate-pulse">
      <div className="aspect-square bg-gray-200 rounded-2xl mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-16"></div>
    </div>
  );

  const renderProfileSkeleton = () => (
    <div className="animate-pulse">
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 bg-gray-200 rounded-full mb-3"></div>
        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-24"></div>
      </div>
      <div className="grid grid-cols-3 gap-1">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>
  );

  const renderSkeleton = () => {
    switch (type) {
      case 'message':
        return renderMessageSkeleton();
      case 'product':
        return renderProductSkeleton();
      case 'profile':
        return renderProfileSkeleton();
      default:
        return renderPostSkeleton();
    }
  };

  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div key={i}>{renderSkeleton()}</div>
      ))}
    </>
  );
};

export default SkeletonLoader;
