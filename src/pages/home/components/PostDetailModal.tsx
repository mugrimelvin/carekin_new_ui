import { useState, useRef, useEffect } from 'react';

interface PostDetailModalProps {
  post: any;
  onClose: () => void;
  onImageClick: (images: string[], index: number) => void;
}

const PostDetailModal = ({ post, onClose, onImageClick }: PostDetailModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [comments, setComments] = useState<{ [key: number]: any[] }>({
    0: [
      { id: 1, author: 'Sarah', authorImage: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20smiling%20friendly&width=200&height=200&seq=c1&orientation=squarish', text: 'This is so helpful! Thank you for sharing 💙', time: '2h ago', likes: 12, replies: [] },
      { id: 2, author: 'Michael', authorImage: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20professional%20friendly&width=200&height=200&seq=c2&orientation=squarish', text: 'I needed this today. Grateful for this community!', time: '4h ago', likes: 8, replies: [] },
      { id: 3, author: 'Grace', authorImage: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20warm%20smile&width=200&height=200&seq=c3&orientation=squarish', text: 'Can you share more details about this?', time: '5h ago', likes: 5, replies: [
        { id: 31, author: post.author, authorImage: post.authorImage, text: 'Of course! Let me know what specific information you need.', time: '4h ago' }
      ] },
    ],
    1: [
      { id: 4, author: 'David', authorImage: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20confident%20professional&width=200&height=200&seq=c4&orientation=squarish', text: 'Great photo! Where was this taken?', time: '3h ago', likes: 15, replies: [] },
      { id: 5, author: 'Linda', authorImage: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20elegant%20smile&width=200&height=200&seq=c5&orientation=squarish', text: 'Love this perspective 📸', time: '6h ago', likes: 20, replies: [] },
    ],
    2: [
      { id: 6, author: 'Peter', authorImage: 'https://readdy.ai/api/search-image?query=african%20man%20portrait%20kind%20friendly&width=200&height=200&seq=c6&orientation=squarish', text: 'This resonates with me so much', time: '1h ago', likes: 7, replies: [] },
    ],
    3: [
      { id: 7, author: 'Nancy', authorImage: 'https://readdy.ai/api/search-image?query=african%20woman%20portrait%20compassionate%20warm&width=200&height=200&seq=c7&orientation=squarish', text: 'Beautiful message! Thank you 🙏', time: '7h ago', likes: 18, replies: [] },
    ]
  });
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [likedComments, setLikedComments] = useState<{ [key: number]: boolean }>({});
  const [commentLikeCounts, setCommentLikeCounts] = useState<{ [key: number]: number }>({});
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const replyTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [newComment]);

  useEffect(() => {
    if (replyTextareaRef.current) {
      replyTextareaRef.current.style.height = 'auto';
      const scrollHeight = replyTextareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      replyTextareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [replyText]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.offsetWidth;
    const index = Math.round(scrollLeft / width);
    setCurrentImageIndex(index);
  };

  const handleLikeComment = (commentId: number, currentLikes: number) => {
    const isLiked = likedComments[commentId];
    setLikedComments((prev) => ({ ...prev, [commentId]: !isLiked }));
    setCommentLikeCounts((prev) => ({ 
      ...prev, 
      [commentId]: isLiked ? (prev[commentId] || currentLikes) - 1 : (prev[commentId] || currentLikes) + 1 
    }));
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const newCommentObj = {
        id: Date.now(),
        author: 'You',
        authorImage: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish',
        text: newComment,
        time: 'Just now',
        likes: 0,
        replies: []
      };
      setComments(prev => ({
        ...prev,
        [currentImageIndex]: [...(prev[currentImageIndex] || []), newCommentObj]
      }));
      setNewComment('');
    }
  };

  const handleAddReply = (commentId: number) => {
    if (replyText.trim()) {
      setComments(prev => {
        const imageComments = [...(prev[currentImageIndex] || [])];
        const commentIndex = imageComments.findIndex(c => c.id === commentId);
        if (commentIndex !== -1) {
          imageComments[commentIndex] = {
            ...imageComments[commentIndex],
            replies: [
              ...imageComments[commentIndex].replies,
              {
                id: Date.now(),
                author: 'You',
                authorImage: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish',
                text: replyText,
                time: 'Just now'
              }
            ]
          };
        }
        return {
          ...prev,
          [currentImageIndex]: imageComments
        };
      });
      setReplyText('');
      setReplyingTo(null);
    }
  };

  const handleDeletePost = () => {
    setShowConfirmDelete(false);
    setSuccessMessage('Post deleted successfully');
    setShowSuccessMessage(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleFlagPost = () => {
    setShowOptionsMenu(false);
    setSuccessMessage('Post reported. You won\'t see this again.');
    setShowSuccessMessage(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleSavePost = () => {
    setShowOptionsMenu(false);
    setSuccessMessage('Post saved successfully');
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 2000);
  };

  const currentComments = comments[currentImageIndex] || [];
  const isOwnPost = post.author === 'You' || post.isOwnPost;
  const hasImages = post.images && post.images.length > 0;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header - Same size as CareKin header */}
      <div 
        className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
        style={{ borderColor: '#F0F0F0' }}
      >
        <button onClick={onClose} className="cursor-pointer active:scale-95 transition-transform">
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <div className="relative">
          <button 
            onClick={() => setShowOptionsMenu(!showOptionsMenu)}
            className="cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-more-2-fill text-lg" style={{ color: '#003F7F' }}></i>
          </button>
          
          {/* Options Menu */}
          {showOptionsMenu && (
            <>
              <div 
                className="fixed inset-0 z-10"
                onClick={() => setShowOptionsMenu(false)}
              ></div>
              <div 
                className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg overflow-hidden z-20"
                style={{ minWidth: '160px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
              >
                <button
                  onClick={handleSavePost}
                  className="w-full px-4 py-3 text-left text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2"
                  style={{ color: '#1F2937' }}
                >
                  <i className="ri-bookmark-line text-base"></i>
                  Save
                </button>
                <button
                  onClick={handleFlagPost}
                  className="w-full px-4 py-3 text-left text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2"
                  style={{ color: '#F59E0B' }}
                >
                  <i className="ri-flag-line text-base"></i>
                  Flag/Report
                </button>
                {isOwnPost && (
                  <button
                    onClick={() => {
                      setShowOptionsMenu(false);
                      setShowConfirmDelete(true);
                    }}
                    className="w-full px-4 py-3 text-left text-sm cursor-pointer hover:bg-gray-50 flex items-center gap-2"
                    style={{ color: '#EF4444' }}
                  >
                    <i className="ri-delete-bin-line text-base"></i>
                    Delete
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Post Content - Static for text posts, scrollable for image posts */}
      {hasImages ? (
        <>
          {/* Post Image - Static */}
          <div className="relative flex-shrink-0">
            {post.images && post.images.length > 1 && (
              <div 
                className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium text-white z-10"
                style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
              >
                {currentImageIndex + 1}/{post.images.length}
              </div>
            )}
            <div
              className="overflow-x-auto flex snap-x snap-mandatory no-scrollbar"
              onScroll={handleScroll}
            >
              {post.images?.map((image: string, idx: number) => (
                <div key={idx} className="w-full flex-shrink-0 snap-start snap-always">
                  <div className="w-full h-96">
                    <img 
                      alt={`Post ${idx + 1}`} 
                      className="w-full h-full object-cover object-top cursor-pointer" 
                      src={image}
                      onClick={() => onImageClick(post.images || [], idx)}
                    />
                  </div>
                </div>
              ))}
            </div>
            {post.images && post.images.length > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {post.images.map((_: string, idx: number) => (
                  <div
                    key={idx}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ 
                      backgroundColor: currentImageIndex === idx ? '#FF1493' : 'rgba(255,255,255,0.5)' 
                    }}
                  ></div>
                ))}
              </div>
            )}
          </div>

          {/* Comments Section - Scrollable */}
          <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
            {/* Post Author Comment */}
            <div className="flex items-start gap-3 mb-4">
              <img
                alt={post.author}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                src={post.authorImage}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{post.author}</h3>
                  <span className="text-xs" style={{ color: '#9CA3AF' }}>{post.time}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{post.content}</p>
              </div>
            </div>

            {/* Comments */}
            {currentComments.map((comment) => (
              <div key={comment.id} className="mb-4">
                <div className="flex items-start gap-3">
                  <img
                    alt={comment.author}
                    className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                    src={comment.authorImage}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{comment.author}</h3>
                      <span className="text-xs" style={{ color: '#9CA3AF' }}>{comment.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-2" style={{ color: '#666666' }}>{comment.text}</p>
                    <div className="flex items-center gap-4">
                      <button 
                        className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                        onClick={() => handleLikeComment(comment.id, comment.likes)}
                      >
                        <i 
                          className={`${likedComments[comment.id] ? 'ri-heart-fill' : 'ri-heart-line'} text-base`}
                          style={{ color: likedComments[comment.id] ? '#EF4444' : '#9CA3AF' }}
                        ></i>
                        <span className="text-xs" style={{ color: '#9CA3AF' }}>
                          {commentLikeCounts[comment.id] !== undefined ? commentLikeCounts[comment.id] : comment.likes}
                        </span>
                      </button>
                      <button 
                        className="text-xs font-medium cursor-pointer" 
                        style={{ color: '#FF1493' }}
                        onClick={() => setReplyingTo(comment.id)}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {comment.replies && comment.replies.length > 0 && (
                  <div className="ml-12 mt-3 space-y-3">
                    {comment.replies.map((reply: any) => (
                      <div key={reply.id} className="flex items-start gap-3">
                        <img
                          alt={reply.author}
                          className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                          src={reply.authorImage}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xs font-semibold" style={{ color: '#1F2937' }}>{reply.author}</h3>
                            <span className="text-xs" style={{ color: '#9CA3AF' }}>{reply.time}</span>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{reply.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Input */}
                {replyingTo === comment.id && (
                  <div className="ml-12 mt-3 flex gap-2">
                    <img
                      alt="You"
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                      src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish"
                    />
                    <div className="flex-1 flex gap-2">
                      <textarea
                        ref={replyTextareaRef}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="flex-1 px-3 py-2 border rounded-2xl text-sm focus:outline-none focus:border-pink-500 resize-none overflow-hidden"
                        style={{ 
                          borderColor: '#E0E0E0',
                          minHeight: '36px',
                          lineHeight: '20px'
                        }}
                        rows={1}
                      />
                      <button
                        onClick={() => handleAddReply(comment.id)}
                        disabled={!replyText.trim()}
                        className="px-3 py-2 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                        style={{
                          backgroundColor: replyText.trim() ? '#FF1493' : '#E0E0E0',
                          color: replyText.trim() ? '#FFFFFF' : '#9CA3AF'
                        }}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Text Post - Static */}
          <div className="flex-shrink-0 px-4 py-4 border-b" style={{ borderColor: '#F0F0F0' }}>
            <div className="flex items-start gap-3 mb-3">
              <img
                alt={post.author}
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                src={post.authorImage}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{post.author}</h3>
                  <span className="text-xs" style={{ color: '#9CA3AF' }}>{post.time}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{post.content}</p>
              </div>
            </div>
          </div>

          {/* Comments Section - Scrollable */}
          <div className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
            {/* Comments */}
            {currentComments.map((comment) => (
              <div key={comment.id} className="mb-4">
                <div className="flex items-start gap-3">
                  <img
                    alt={comment.author}
                    className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                    src={comment.authorImage}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{comment.author}</h3>
                      <span className="text-xs" style={{ color: '#9CA3AF' }}>{comment.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-2" style={{ color: '#666666' }}>{comment.text}</p>
                    <div className="flex items-center gap-4">
                      <button 
                        className="flex items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                        onClick={() => handleLikeComment(comment.id, comment.likes)}
                      >
                        <i 
                          className={`${likedComments[comment.id] ? 'ri-heart-fill' : 'ri-heart-line'} text-base`}
                          style={{ color: likedComments[comment.id] ? '#EF4444' : '#9CA3AF' }}
                        ></i>
                        <span className="text-xs" style={{ color: '#9CA3AF' }}>
                          {commentLikeCounts[comment.id] !== undefined ? commentLikeCounts[comment.id] : comment.likes}
                        </span>
                      </button>
                      <button 
                        className="text-xs font-medium cursor-pointer" 
                        style={{ color: '#FF1493' }}
                        onClick={() => setReplyingTo(comment.id)}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {comment.replies && comment.replies.length > 0 && (
                  <div className="ml-12 mt-3 space-y-3">
                    {comment.replies.map((reply: any) => (
                      <div key={reply.id} className="flex items-start gap-3">
                        <img
                          alt={reply.author}
                          className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                          src={reply.authorImage}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xs font-semibold" style={{ color: '#1F2937' }}>{reply.author}</h3>
                            <span className="text-xs" style={{ color: '#9CA3AF' }}>{reply.time}</span>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{reply.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Input */}
                {replyingTo === comment.id && (
                  <div className="ml-12 mt-3 flex gap-2">
                    <img
                      alt="You"
                      className="w-7 h-7 rounded-full object-cover flex-shrink-0"
                      src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish"
                    />
                    <div className="flex-1 flex gap-2">
                      <textarea
                        ref={replyTextareaRef}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="flex-1 px-3 py-2 border rounded-2xl text-sm focus:outline-none focus:border-pink-500 resize-none overflow-hidden"
                        style={{ 
                          borderColor: '#E0E0E0',
                          minHeight: '36px',
                          lineHeight: '20px'
                        }}
                        rows={1}
                      />
                      <button
                        onClick={() => handleAddReply(comment.id)}
                        disabled={!replyText.trim()}
                        className="px-3 py-2 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                        style={{
                          backgroundColor: replyText.trim() ? '#FF1493' : '#E0E0E0',
                          color: replyText.trim() ? '#FFFFFF' : '#9CA3AF'
                        }}
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Comment Input */}
      <div className="border-t p-4 flex-shrink-0" style={{ borderColor: '#F0F0F0' }}>
        <div className="flex gap-2">
          <img
            alt="You"
            className="w-9 h-9 rounded-full object-cover flex-shrink-0"
            src="https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%2C%20warm%20lighting%2C%20friendly%20expression%2C%20clean%20background&width=200&height=200&seq=usermood&orientation=squarish"
          />
          <div className="flex-1 flex gap-2">
            <textarea
              ref={textareaRef}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2.5 border rounded-2xl text-sm focus:outline-none focus:border-pink-500 resize-none overflow-hidden"
              style={{ 
                borderColor: '#E0E0E0',
                minHeight: '40px',
                lineHeight: '20px'
              }}
              rows={1}
            />
            <button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
              style={{
                backgroundColor: newComment.trim() ? '#FF1493' : '#E0E0E0',
                color: newComment.trim() ? '#FFFFFF' : '#9CA3AF'
              }}
            >
              Post
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showConfirmDelete && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowConfirmDelete(false)}
          ></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl z-[60] p-6 max-w-sm w-full mx-4">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#FEE2E2' }}>
              <i className="ri-delete-bin-line text-3xl" style={{ color: '#EF4444' }}></i>
            </div>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>Delete Post?</h3>
            <p className="text-sm text-center mb-6" style={{ color: '#666666' }}>
              This action cannot be undone. Your post will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmDelete(false)}
                className="flex-1 py-3 rounded-full text-sm font-semibold cursor-pointer border"
                style={{ borderColor: '#E0E0E0', color: '#666666' }}
              >
                Cancel
              </button>
              <button
                onClick={handleDeletePost}
                className="flex-1 py-3 rounded-full text-sm font-semibold text-white cursor-pointer"
                style={{ backgroundColor: '#EF4444' }}
              >
                Delete
              </button>
            </div>
          </div>
        </>
      )}

      {/* Success Message */}
      {showSuccessMessage && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[70] px-6 py-3 rounded-full shadow-lg"
          style={{ backgroundColor: '#22C55E' }}
        >
          <p className="text-white text-sm font-semibold">{successMessage}</p>
        </div>
      )}
    </div>
  );
};

export default PostDetailModal;
