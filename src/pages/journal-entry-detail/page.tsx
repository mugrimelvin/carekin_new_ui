import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CustomDropdown from '../../components/base/CustomDropdown';
import CustomConfirm from '../../components/base/CustomConfirm';
import SuccessMessage from '../../components/base/SuccessMessage';
import LinkAppointmentModal from '../appointments/components/LinkAppointmentModal';

const JournalEntryDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showMenu, setShowMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showLinkAppointmentModal, setShowLinkAppointmentModal] = useState(false);
  const [showMoodDetailModal, setShowMoodDetailModal] = useState(false);

  // Mock data
  const entry = {
    id: id || '1',
    date: 'Thursday, December 19, 2024, 3:45 PM',
    mood: {
      emoji: '😰',
      name: 'Anxious',
      intensity: 4
    },
    title: 'Feeling Overwhelmed About Upcoming Appointment',
    content: `Today has been particularly challenging. I've been feeling anxious about my upcoming doctor's appointment next week. The uncertainty of what they might find is weighing heavily on my mind.

I tried some deep breathing exercises this morning, which helped a little. I'm grateful for my support system - talking to Sarah yesterday really helped me feel less alone in this journey.

I need to remember that it's okay to feel this way, and that taking care of my mental health is just as important as my physical health.`,
    photos: [
      'https://readdy.ai/api/search-image?query=peaceful%20morning%20meditation%20scene%20with%20soft%20natural%20light%20streaming%20through%20window%20creating%20calm%20atmosphere&width=800&height=600&seq=journal1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=cozy%20journal%20notebook%20with%20pen%20on%20wooden%20table%20warm%20lighting%20peaceful%20setting&width=800&height=600&seq=journal2&orientation=landscape'
    ],
    tags: ['Emotions', 'Treatment', 'Reflections', 'Progress'],
    privacy: 'private' as const,
    insights: [
      {
        icon: '💡',
        text: "You've written about sleep struggles 5 times this month. Consider tracking your sleep patterns.",
        action: 'Track Sleep'
      }
    ]
  };

  const handleEdit = () => {
    setShowMenu(false);
    navigate(`/journal-entry`, { state: { entry } });
  };

  const handleShare = () => {
    setShowMenu(false);
    setSuccessMessage('Share functionality coming soon!');
    setShowSuccessMessage(true);
  };

  const handleExport = () => {
    setShowMenu(false);
    setSuccessMessage('Exporting entry as PDF...');
    setShowSuccessMessage(true);
  };

  const handleDelete = () => {
    navigate('/journal-library');
  };

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      top: rect.bottom + 8,
      right: window.innerWidth - rect.right
    });
    setShowMenu(!showMenu);
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % entry.photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + entry.photos.length) % entry.photos.length);
  };

  const menuOptions = [
    { label: 'Edit', value: 'edit', icon: 'ri-edit-line' },
    { label: 'Share', value: 'share', icon: 'ri-share-line' },
    { label: 'Export', value: 'export', icon: 'ri-download-line' },
    { label: 'Delete', value: 'delete', icon: 'ri-delete-bin-line', color: '#EF4444' }
  ];

  const handleMenuSelect = (value: string) => {
    switch (value) {
      case 'edit':
        handleEdit();
        break;
      case 'share':
        handleShare();
        break;
      case 'export':
        handleExport();
        break;
      case 'delete':
        setShowDeleteConfirm(true);
        break;
    }
  };

  const handleLinkAppointment = (appointmentId: string) => {
    setSuccessMessage('Linked to appointment successfully!');
    setShowSuccessMessage(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <SuccessMessage
        isVisible={showSuccessMessage}
        message={successMessage}
        onClose={() => setShowSuccessMessage(false)}
      />

      {/* Header - REDUCED SIZE */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between px-4" style={{ paddingTop: '8px', paddingBottom: '8px' }}>
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer">
            <i className="ri-arrow-left-line text-xl text-gray-700"></i>
          </button>
          <h1 className="text-base font-semibold text-gray-900">Journal Entry</h1>
          <button
            onClick={handleMenuClick}
            className="p-2 hover:bg-gray-100 rounded-full cursor-pointer"
          >
            <i className="ri-more-2-fill text-xl text-gray-700"></i>
          </button>
        </div>
      </div>

      <CustomDropdown
        isOpen={showMenu}
        onClose={() => setShowMenu(false)}
        options={menuOptions}
        onSelect={handleMenuSelect}
        position={menuPosition}
      />

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Date/Time */}
        <p className="text-sm text-gray-500">{entry.date}</p>

        {/* Mood Badge with Intensity Bar */}
        {entry.mood && (
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-purple-50 rounded-full">
            <span className="text-2xl">{entry.mood.emoji}</span>
            <div>
              <span className="text-sm font-medium text-gray-900 block">
                {entry.mood.name}
              </span>
              {/* Intensity Bar */}
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`rounded-full transition-all ${
                      level <= entry.mood.intensity
                        ? 'w-2 h-2'
                        : 'w-1.5 h-1.5'
                    }`}
                    style={{
                      backgroundColor: level <= entry.mood.intensity
                        ? level <= 2
                          ? '#93C5FD'
                          : level <= 3
                          ? '#60A5FA'
                          : level <= 4
                          ? '#FB923C'
                          : '#EF4444'
                        : '#E5E7EB'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900">{entry.title}</h1>

        {/* Content */}
        <div className="prose prose-gray max-w-none">
          <p className="text-base text-gray-700 whitespace-pre-line" style={{ lineHeight: '1.6' }}>
            {entry.content}
          </p>
        </div>

        {/* Photos Gallery */}
        {entry.photos.length > 0 && (
          <div className="relative">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
              <img
                src={entry.photos[currentPhotoIndex]}
                alt={`Photo ${currentPhotoIndex + 1}`}
                className="w-full h-full object-cover"
              />

              {entry.photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    <i className="ri-arrow-left-s-line text-xl text-gray-700"></i>
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    <i className="ri-arrow-right-s-line text-xl text-gray-700"></i>
                  </button>

                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {entry.photos.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPhotoIndex(index)}
                        className={`w-2 h-2 rounded-full cursor-pointer ${
                          index === currentPhotoIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {entry.photos.length > 1 && (
              <p className="text-xs text-gray-500 text-center mt-2">
                {currentPhotoIndex + 1} / {entry.photos.length}
              </p>
            )}
          </div>
        )}

        {/* Tags */}
        {entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Related Insights */}
        {entry.insights.map((insight, index) => (
          <div key={index} className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{insight.icon}</span>
              <div className="flex-1">
                <p className="text-sm text-gray-700 mb-3">{insight.text}</p>
                <button className="text-sm font-medium text-pink-600 hover:text-pink-700 cursor-pointer">
                  {insight.action} →
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Quick Actions Toolbar */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleEdit}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <i className="ri-edit-line text-2xl text-gray-600"></i>
              <span className="text-xs text-gray-700">Edit Entry</span>
            </button>
            <button
              onClick={() => setShowMoodDetailModal(true)}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <i className="ri-line-chart-line text-2xl text-gray-600"></i>
              <span className="text-xs text-gray-700">View Moods</span>
            </button>
            <button
              onClick={() => setShowLinkAppointmentModal(true)}
              className="flex flex-col items-center gap-2 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <i className="ri-calendar-check-line text-2xl text-gray-600"></i>
              <span className="text-xs text-gray-700">Link Appointment</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        {/* Removed Share to Community and Edit buttons */}
      </div>

      {/* Delete Confirmation Modal */}
      <CustomConfirm
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Entry?"
        message="This action cannot be undone. Your journal entry will be permanently deleted."
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      {/* Link Appointment Modal */}
      <LinkAppointmentModal
        isOpen={showLinkAppointmentModal}
        onClose={() => setShowLinkAppointmentModal(false)}
        onLink={handleLinkAppointment}
      />

      {/* Mood Detail Modal (without CTA buttons) */}
      {showMoodDetailModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowMoodDetailModal(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full bg-gray-300"></div>
            </div>
            
            <h3 className="text-lg font-bold mb-4 text-gray-900">Your Mood</h3>

            <div className="mb-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div 
                      className="w-16 h-16 rounded-full p-0.5"
                      style={{ backgroundColor: '#9333EA' }}
                    >
                      <img
                        src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20healthcare%20patient&width=144&height=144&seq=mood-detail-profile-001&orientation=squarish"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover border-2 border-white"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                      <div 
                        className="absolute inset-0 rounded-full"
                        style={{ border: '2px solid #9333EA', backgroundColor: 'white' }}
                      ></div>
                      <span className="text-base relative z-10">{entry.mood?.emoji}</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative bg-gray-100 rounded-xl rounded-tl-sm p-4">
                    <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                    
                    <p className="text-xs font-medium mb-2">
                      <span className="text-gray-900">You're </span>
                      <span style={{ color: '#9333EA' }}>{entry.mood?.name}</span>
                    </p>
                    <p className="text-sm text-gray-800 leading-relaxed">Feeling this way today</p>
                  </div>
                  
                  <div className="flex items-center justify-between gap-4 px-1 mt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Intensity:</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <div
                            key={level}
                            className={`rounded-full ${level <= (entry.mood?.intensity || 0) ? 'w-2 h-2' : 'w-1.5 h-1.5'}`}
                            style={{
                              backgroundColor: level <= (entry.mood?.intensity || 0)
                                ? level <= 2 ? '#93C5FD' : level <= 3 ? '#60A5FA' : level <= 4 ? '#FB923C' : '#EF4444'
                                : '#E5E7EB'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowMoodDetailModal(false)}
              className="w-full py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer"
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default JournalEntryDetailPage;
