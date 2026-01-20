import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';

interface Review {
  id: string;
  user: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  rating: number;
  date: string;
  title: string;
  content: string;
  images?: string[];
  helpful: number;
  verified_purchase: boolean;
  seller_response?: {
    content: string;
    date: string;
  };
}

const ProductReviewsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');

  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating_high' | 'rating_low'>('recent');
  const [showWriteReview, setShowWriteReview] = useState(false);

  // Mock product data
  const product = {
    id: productId || '1',
    name: 'Organic Moringa Powder',
    image: 'https://readdy.ai/api/search-image?query=organic%20moringa%20powder%20in%20clear%20glass%20jar%20with%20green%20leaves%20white%20clean%20background%20product%20photography%20natural%20health%20supplement&width=80&height=80&seq=prod1&orientation=squarish',
    averageRating: 4.6,
    totalReviews: 128
  };

  const reviews: Review[] = [
    {
      id: '1',
      user: {
        name: 'Grace Wanjiku',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20woman%20smiling%20portrait%20clean%20simple%20background%20natural%20lighting%20friendly%20approachable&width=50&height=50&seq=reviewer1&orientation=squarish',
        verified: true
      },
      rating: 5,
      date: '2024-01-10',
      title: 'Excellent quality and fast delivery!',
      content: 'I have been using this moringa powder for 3 weeks now and I can already feel the difference in my energy levels. The quality is excellent and it arrived well packaged. Highly recommend!',
      images: [
        'https://readdy.ai/api/search-image?query=moringa%20powder%20product%20photo%20customer%20review%20natural%20lighting%20home%20setting&width=200&height=200&seq=review1&orientation=squarish'
      ],
      helpful: 24,
      verified_purchase: true,
      seller_response: {
        content: 'Thank you so much for your wonderful review, Grace! We are thrilled to hear that you are experiencing positive results. Your health and satisfaction are our top priorities.',
        date: '2024-01-11'
      }
    },
    {
      id: '2',
      user: {
        name: 'John Kamau',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20man%20smiling%20portrait%20clean%20simple%20background%20natural%20lighting%20confident&width=50&height=50&seq=reviewer2&orientation=squarish',
        verified: true
      },
      rating: 4,
      date: '2024-01-08',
      title: 'Good product, slightly expensive',
      content: 'The moringa powder is of good quality and I can taste the freshness. However, I think the price is a bit high compared to other brands. Overall satisfied with the purchase.',
      helpful: 12,
      verified_purchase: true
    },
    {
      id: '3',
      user: {
        name: 'Amina Hassan',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20woman%20hijab%20smiling%20portrait%20clean%20simple%20background%20natural%20lighting%20warm&width=50&height=50&seq=reviewer3&orientation=squarish',
        verified: true
      },
      rating: 5,
      date: '2024-01-05',
      title: 'Best moringa powder I have tried!',
      content: 'I have tried several brands of moringa powder and this is by far the best. It dissolves easily in water and has a pleasant taste. I add it to my smoothies every morning.',
      images: [
        'https://readdy.ai/api/search-image?query=green%20smoothie%20with%20moringa%20powder%20healthy%20drink%20natural%20lighting%20kitchen%20setting&width=200&height=200&seq=review2&orientation=squarish',
        'https://readdy.ai/api/search-image?query=moringa%20powder%20jar%20opened%20showing%20green%20powder%20natural%20lighting%20home%20setting&width=200&height=200&seq=review3&orientation=squarish'
      ],
      helpful: 18,
      verified_purchase: true
    },
    {
      id: '4',
      user: {
        name: 'Peter Ochieng',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20man%20portrait%20clean%20simple%20background%20natural%20lighting%20friendly&width=50&height=50&seq=reviewer4&orientation=squarish',
        verified: true
      },
      rating: 3,
      date: '2024-01-03',
      title: 'Average product',
      content: 'The product is okay but nothing special. I expected more based on the reviews. The taste is a bit bitter for my liking.',
      helpful: 5,
      verified_purchase: true
    },
    {
      id: '5',
      user: {
        name: 'Mary Njeri',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20woman%20smiling%20portrait%20clean%20simple%20background%20natural%20lighting%20cheerful&width=50&height=50&seq=reviewer5&orientation=squarish',
        verified: true
      },
      rating: 5,
      date: '2024-01-01',
      title: 'Amazing health benefits!',
      content: 'I started taking this moringa powder on my doctor recommendation and I am so glad I did. My blood pressure has improved and I feel more energetic. Thank you!',
      helpful: 31,
      verified_purchase: true,
      seller_response: {
        content: 'We are so happy to hear about your positive health improvements, Mary! Thank you for choosing our product and for sharing your experience.',
        date: '2024-01-02'
      }
    }
  ];

  const ratingDistribution = [
    { stars: 5, count: 89, percentage: 69 },
    { stars: 4, count: 25, percentage: 20 },
    { stars: 3, count: 10, percentage: 8 },
    { stars: 2, count: 3, percentage: 2 },
    { stars: 1, count: 1, percentage: 1 }
  ];

  const filteredReviews = filterRating 
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'helpful':
        return b.helpful - a.helpful;
      case 'rating_high':
        return b.rating - a.rating;
      case 'rating_low':
        return a.rating - b.rating;
      default:
        return 0;
    }
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderStars = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClass = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-xl' : 'text-base';
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`${star <= rating ? 'ri-star-fill text-amber-400' : 'ri-star-line text-gray-300'} ${sizeClass}`}
          ></i>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-6">
      <TopHeader title="Customer Reviews" showBack onBackClick={() => navigate(-1)} />

      <div className="px-4 pt-20 pb-6 space-y-6">
        {/* Product Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
              <div className="flex items-center gap-2">
                {renderStars(Math.round(product.averageRating))}
                <span className="text-sm font-semibold text-gray-900">{product.averageRating}</span>
                <span className="text-sm text-gray-500">({product.totalReviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          <div className="space-y-2">
            {ratingDistribution.map((dist) => (
              <button
                key={dist.stars}
                onClick={() => setFilterRating(filterRating === dist.stars ? null : dist.stars)}
                className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                  filterRating === dist.stars ? 'bg-teal-50' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-medium text-gray-900">{dist.stars}</span>
                  <i className="ri-star-fill text-amber-400 text-sm"></i>
                </div>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full"
                    style={{ width: `${dist.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">{dist.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort & Filter */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {filteredReviews.length} review{filteredReviews.length !== 1 ? 's' : ''}
            {filterRating && ` with ${filterRating} stars`}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="recent">Most Recent</option>
            <option value="helpful">Most Helpful</option>
            <option value="rating_high">Highest Rating</option>
            <option value="rating_low">Lowest Rating</option>
          </select>
        </div>

        {/* Write Review Button */}
        <button
          onClick={() => setShowWriteReview(true)}
          className="w-full px-6 py-4 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/30 whitespace-nowrap"
        >
          <i className="ri-edit-line mr-2"></i>
          Write a Review
        </button>

        {/* Reviews List */}
        <div className="space-y-4">
          {sortedReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-2xl p-4 shadow-sm">
              {/* Reviewer Info */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={review.user.avatar}
                    alt={review.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">{review.user.name}</span>
                      {review.user.verified && (
                        <i className="ri-verified-badge-fill text-teal-600 text-sm"></i>
                      )}
                    </div>
                    <div className="text-xs text-gray-500">{formatDate(review.date)}</div>
                  </div>
                </div>
                {review.verified_purchase && (
                  <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs font-medium rounded-full whitespace-nowrap">
                    Verified Purchase
                  </span>
                )}
              </div>

              {/* Rating */}
              <div className="mb-2">
                {renderStars(review.rating)}
              </div>

              {/* Review Title */}
              <h4 className="font-semibold text-gray-900 mb-2">{review.title}</h4>

              {/* Review Content */}
              <p className="text-gray-600 text-sm mb-3">{review.content}</p>

              {/* Review Images */}
              {review.images && review.images.length > 0 && (
                <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                  {review.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Review ${index + 1}`}
                      className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                    />
                  ))}
                </div>
              )}

              {/* Helpful Button */}
              <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-teal-600 transition-colors">
                  <i className="ri-thumb-up-line"></i>
                  <span>Helpful ({review.helpful})</span>
                </button>
                <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  <i className="ri-flag-line"></i>
                  <span>Report</span>
                </button>
              </div>

              {/* Seller Response */}
              {review.seller_response && (
                <div className="mt-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="ri-store-line text-blue-600"></i>
                    <span className="text-sm font-semibold text-blue-900">Seller Response</span>
                    <span className="text-xs text-blue-600">• {formatDate(review.seller_response.date)}</span>
                  </div>
                  <p className="text-sm text-blue-800">{review.seller_response.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      {showWriteReview && (
        <WriteReviewModal
          product={product}
          onClose={() => setShowWriteReview(false)}
        />
      )}
    </div>
  );
};

// Write Review Modal Component
const WriteReviewModal = ({ product, onClose }: { product: any; onClose: () => void }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    if (rating === 0 || !title.trim() || !content.trim()) return;
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
        <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Write a Review</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              <i className="ri-close-line text-xl text-gray-600"></i>
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Product Info */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">{product.name}</div>
              </div>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Your Rating *
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <i
                      className={`${
                        star <= (hoverRating || rating)
                          ? 'ri-star-fill text-amber-400'
                          : 'ri-star-line text-gray-300'
                      } text-3xl`}
                    ></i>
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 text-sm text-gray-600">
                    {rating === 1 && 'Poor'}
                    {rating === 2 && 'Fair'}
                    {rating === 3 && 'Good'}
                    {rating === 4 && 'Very Good'}
                    {rating === 5 && 'Excellent'}
                  </span>
                )}
              </div>
            </div>

            {/* Review Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Review Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Summarize your experience..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                maxLength={100}
              />
              <div className="text-xs text-gray-400 mt-1 text-right">{title.length}/100</div>
            </div>

            {/* Review Content */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Your Review *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your experience with this product..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                rows={5}
                maxLength={1000}
              />
              <div className="text-xs text-gray-400 mt-1 text-right">{content.length}/1000</div>
            </div>

            {/* Add Photos */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Add Photos (Optional)
              </label>
              <button className="w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-teal-500 hover:bg-teal-50 transition-colors">
                <i className="ri-image-add-line text-3xl text-gray-400 mb-2"></i>
                <div className="text-sm text-gray-600">Click to upload photos</div>
                <div className="text-xs text-gray-400 mt-1">Max 5 photos, up to 5MB each</div>
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={rating === 0 || !title.trim() || !content.trim()}
              className={`w-full px-6 py-4 rounded-xl font-semibold text-white transition-all whitespace-nowrap ${
                rating > 0 && title.trim() && content.trim()
                  ? 'bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/30'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Submit Review
            </button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-4xl text-teal-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Review Submitted!</h3>
            <p className="text-gray-600">
              Thank you for sharing your experience. Your review helps others make informed decisions.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductReviewsPage;