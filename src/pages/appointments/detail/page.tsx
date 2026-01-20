import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { appointmentsData } from '../../../mocks/appointments';
import CancelAppointmentModal from './components/CancelAppointmentModal';
import RescheduleModal from '../components/RescheduleModal';
import LinkTrackerModal from '../components/LinkTrackerModal';
import CustomConfirm from '../../../components/base/CustomConfirm';
import SuccessMessage from '../../../components/base/SuccessMessage';
import RescheduleAppointmentModal from './components/RescheduleAppointmentModal';
import TopHeader from '../../../components/feature/TopHeader';
import BottomNavigation from '../../../components/feature/BottomNavigation';

const AppointmentDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showCampaignDetail, setShowCampaignDetail] = useState(false);
  const [showLinkTrackerModal, setShowLinkTrackerModal] = useState(false);
  const [selectedTrackerType, setSelectedTrackerType] = useState<'mood' | 'journal' | 'symptom'>('mood');
  const [linkedTrackers, setLinkedTrackers] = useState<any>({
    mood: ['m1', 'm2'],
    journal: ['j1'],
    symptom: ['s1', 's2']
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showAddToCalendarConfirm, setShowAddToCalendarConfirm] = useState(false);
  const [showLinkTrackers, setShowLinkTrackers] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const appointment = appointmentsData.find(apt => apt.id === id);

  if (!appointment) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
        <i className="ri-calendar-close-line text-6xl text-gray-300 mb-4"></i>
        <h2 className="text-xl font-bold text-gray-800 mb-2">Appointment Not Found</h2>
        <p className="text-sm text-gray-500 mb-6 text-center">
          The appointment you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/appointments')}
          className="px-6 py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ backgroundColor: '#FF1493' }}
        >
          Back to Appointments
        </button>
      </div>
    );
  }

  const handleReschedule = () => {
    setShowRescheduleModal(true);
  };

  const handleCancel = () => {
    setShowCancelModal(true);
  };

  const handleConfirmReschedule = (newDate: string, newTime: string, reason: string) => {
    // Handle reschedule logic here
    console.log('Rescheduling to:', newDate, newTime, 'Reason:', reason);
    setShowRescheduleModal(false);
    setSuccessMessage('Appointment rescheduled successfully!');
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 3000);
  };

  const handleConfirmCancel = () => {
    // Handle cancel logic here
    console.log('Appointment cancelled');
    setShowCancelModal(false);
    setSuccessMessage('Appointment cancelled successfully');
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
      navigate('/appointments');
    }, 2000);
  };

  const handleRescheduleInstead = () => {
    setShowCancelModal(false);
    setShowRescheduleModal(true);
  };

  const handleAddToCalendar = () => {
    setShowAddToCalendarConfirm(false);
    setSuccessMessage('Added to calendar successfully!');
    setShowSuccessMessage(true);
  };

  const handleGetDirections = () => {
    const encodedAddress = encodeURIComponent(appointment.location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  const handleLinkTracker = (type: 'mood' | 'journal' | 'symptom') => {
    setSelectedTrackerType(type);
    setShowLinkTrackerModal(true);
  };

  const handleTrackerLink = (trackerIds: string[]) => {
    setLinkedTrackers({
      ...linkedTrackers,
      [selectedTrackerType]: [...(linkedTrackers[selectedTrackerType] || []), ...trackerIds]
    });
    setSuccessMessage(`${selectedTrackerType === 'mood' ? 'Mood' : selectedTrackerType === 'journal' ? 'Journal' : 'Symptom'} entries linked successfully!`);
    setShowSuccessMessage(true);
  };

  const handleViewTracker = (type: 'mood' | 'journal' | 'symptom', trackerId: string) => {
    if (type === 'mood') {
      navigate('/mytracker', { state: { tab: 'mood' } });
    } else if (type === 'journal') {
      navigate(`/journal-entry-detail/${trackerId}`);
    } else if (type === 'symptom') {
      navigate(`/symptom-detail/${trackerId}`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <span className="text-sm font-semibold text-emerald-700">Confirmed</span>
          </div>
        );
      case 'pending':
        return (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-50">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <span className="text-sm font-semibold text-amber-700">Pending</span>
          </div>
        );
      case 'cancelled':
        return (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <span className="text-sm font-semibold text-red-700">Cancelled</span>
          </div>
        );
      default:
        return null;
    }
  };

  // Mock tracker data
  const trackerData = {
    mood: [
      { id: 'm1', date: 'Dec 22, 2024', emoji: '😊', mood: 'Happy', intensity: 4 },
      { id: 'm2', date: 'Dec 21, 2024', emoji: '😰', mood: 'Anxious', intensity: 3 }
    ],
    journal: [
      { id: 'j1', date: 'Dec 22, 2024', title: 'Feeling hopeful today', preview: 'Today was a good day...' }
    ],
    symptom: [
      { id: 's1', date: 'Dec 22, 2024', symptom: 'Headache', intensity: 7 },
      { id: 's2', date: 'Dec 21, 2024', symptom: 'Fatigue', intensity: 6 }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-indigo-50 pb-24">
      <TopHeader title="Appointment Details" showBack />

      <SuccessMessage
        isVisible={showSuccessMessage}
        message={successMessage}
        onClose={() => setShowSuccessMessage(false)}
      />

      {/* Hero Section with Provider */}
      <div className="relative px-4 pt-6 pb-8">
        <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-3xl p-6 shadow-lg">
          <div className="flex items-start gap-4 mb-6">
            <div className="relative">
              <img
                alt={appointment.providerName}
                className="w-20 h-20 rounded-2xl object-cover object-top border-4 border-white/30"
                src={appointment.providerAvatar}
              />
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center">
                <i className="ri-verified-badge-fill text-lg text-teal-500"></i>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">{appointment.providerName}</h2>
              <p className="text-sm text-teal-50 mb-3">{appointment.appointmentType}</p>
              {getStatusBadge(appointment.status)}
            </div>
          </div>

          {/* Date & Time Card */}
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                <i className="ri-calendar-event-fill text-2xl text-white"></i>
              </div>
              <div className="flex-1">
                <p className="text-xs text-teal-50 mb-0.5">Scheduled for</p>
                <p className="text-base font-bold text-white">{appointment.date}</p>
                <p className="text-sm font-semibold text-teal-50">{appointment.time}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-4 space-y-4">
        {/* Location & Contact */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i className="ri-map-pin-line text-xl text-teal-500"></i>
            Location & Contact
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="ri-building-line text-lg text-teal-600"></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-600 mb-0.5">Address</p>
                <p className="text-sm font-medium text-gray-900">{appointment.location}</p>
              </div>
              <button
                onClick={handleGetDirections}
                className="px-3 py-1.5 bg-teal-50 text-teal-600 rounded-lg text-xs font-semibold hover:bg-teal-100 cursor-pointer whitespace-nowrap"
              >
                Directions
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="ri-phone-line text-lg text-indigo-600"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-0.5">Phone</p>
                <p className="text-sm font-medium text-gray-900">{appointment.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Trackers */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <i className="ri-links-line text-xl text-teal-500"></i>
              Linked Trackers
            </h3>
            <button
              onClick={() => navigate(`/link-trackers?id=${appointment.id}`)}
              className="text-teal-600 text-sm font-semibold hover:text-teal-700 cursor-pointer whitespace-nowrap"
            >
              Manage
            </button>
          </div>

          <div className="space-y-3">
            {/* Mood Trackers */}
            {linkedTrackers.mood && linkedTrackers.mood.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-purple-100 rounded-lg flex items-center justify-center">
                    <i className="ri-emotion-line text-sm text-purple-600"></i>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Mood Entries</p>
                  <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                    {linkedTrackers.mood.length}
                  </span>
                </div>
                <div className="space-y-2 ml-8">
                  {trackerData.mood.filter(m => linkedTrackers.mood.includes(m.id)).map(mood => (
                    <div
                      key={mood.id}
                      onClick={() => handleViewTracker('mood', mood.id)}
                      className="p-3 bg-purple-50/50 rounded-xl cursor-pointer hover:bg-purple-50 transition-colors border border-purple-100"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{mood.emoji}</span>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{mood.mood}</p>
                            <p className="text-xs text-gray-500">{mood.date}</p>
                          </div>
                        </div>
                        <i className="ri-arrow-right-s-line text-gray-400"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Journal Trackers */}
            {linkedTrackers.journal && linkedTrackers.journal.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <i className="ri-book-line text-sm text-indigo-600"></i>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Journal Entries</p>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                    {linkedTrackers.journal.length}
                  </span>
                </div>
                <div className="space-y-2 ml-8">
                  {trackerData.journal.filter(j => linkedTrackers.journal.includes(j.id)).map(journal => (
                    <div
                      key={journal.id}
                      onClick={() => handleViewTracker('journal', journal.id)}
                      className="p-3 bg-indigo-50/50 rounded-xl cursor-pointer hover:bg-indigo-50 transition-colors border border-indigo-100"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">{journal.title}</p>
                          <p className="text-xs text-gray-500">{journal.date}</p>
                        </div>
                        <i className="ri-arrow-right-s-line text-gray-400"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Symptom Trackers */}
            {linkedTrackers.symptom && linkedTrackers.symptom.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-rose-100 rounded-lg flex items-center justify-center">
                    <i className="ri-heart-pulse-line text-sm text-rose-600"></i>
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Symptom Logs</p>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                    {linkedTrackers.symptom.length}
                  </span>
                </div>
                <div className="space-y-2 ml-8">
                  {trackerData.symptom.filter(s => linkedTrackers.symptom.includes(s.id)).map(symptom => (
                    <div
                      key={symptom.id}
                      onClick={() => handleViewTracker('symptom', symptom.id)}
                      className="p-3 bg-rose-50/50 rounded-xl cursor-pointer hover:bg-rose-50 transition-colors border border-rose-100"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{symptom.symptom}</p>
                          <p className="text-xs text-gray-500">{symptom.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-orange-600">{symptom.intensity}/10</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Tracker Buttons */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
              <button
                onClick={() => handleLinkTracker('mood')}
                className="px-3 py-2.5 bg-purple-50 text-purple-700 rounded-xl text-xs font-semibold hover:bg-purple-100 cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <i className="ri-add-line text-sm"></i>
                Mood
              </button>
              <button
                onClick={() => handleLinkTracker('journal')}
                className="px-3 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-xs font-semibold hover:bg-indigo-100 cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <i className="ri-add-line text-sm"></i>
                Journal
              </button>
              <button
                onClick={() => handleLinkTracker('symptom')}
                className="px-3 py-2.5 bg-rose-50 text-rose-700 rounded-xl text-xs font-semibold hover:bg-rose-100 cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <i className="ri-add-line text-sm"></i>
                Symptom
              </button>
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        {appointment.notes && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <i className="ri-file-text-line text-xl text-teal-500"></i>
              Additional Notes
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">{appointment.notes}</p>
          </div>
        )}

        {/* Campaign Reference */}
        {appointment.campaignReference && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <i className="ri-link text-xl text-teal-500"></i>
              Campaign Reference
            </h3>
            <div
              onClick={() => setShowCampaignDetail(true)}
              className="p-4 bg-gradient-to-br from-teal-50 to-indigo-50 rounded-xl cursor-pointer hover:shadow-md transition-all border border-teal-100"
            >
              <p className="text-xs text-teal-600 font-semibold mb-2">Initiated from:</p>
              <div className="flex items-center gap-3">
                <img
                  alt="Campaign"
                  className="w-16 h-16 rounded-xl object-cover object-top border-2 border-white"
                  src={appointment.campaignReference.thumbnail}
                />
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900 line-clamp-2">
                    {appointment.campaignReference.title}
                  </p>
                </div>
                <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleReschedule}
            className="w-full px-6 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-2xl font-semibold hover:from-teal-600 hover:to-teal-700 active:scale-[0.98] transition-all shadow-lg shadow-teal-500/30 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
          >
            <i className="ri-calendar-schedule-line text-lg"></i>
            Reschedule Appointment
          </button>
          <button
            onClick={handleCancel}
            className="w-full px-6 py-4 bg-white text-red-600 border-2 border-red-200 rounded-2xl font-semibold hover:bg-red-50 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
          >
            <i className="ri-close-circle-line text-lg"></i>
            Cancel Appointment
          </button>
        </div>
      </div>

      <BottomNavigation />

      {/* Modals */}
      <RescheduleAppointmentModal
        isOpen={showRescheduleModal}
        onClose={() => setShowRescheduleModal(false)}
        appointment={{
          id: appointment.id,
          provider: appointment.provider,
          date: appointment.date,
          time: appointment.time,
        }}
        onConfirm={handleConfirmReschedule}
      />

      <CancelAppointmentModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        appointment={{
          id: appointment.id,
          provider: appointment.provider,
          date: appointment.date,
          time: appointment.time,
        }}
        onConfirmCancel={handleConfirmCancel}
        onRescheduleInstead={handleRescheduleInstead}
      />

      <LinkTrackerModal
        isOpen={showLinkTrackerModal}
        onClose={() => setShowLinkTrackerModal(false)}
        onLink={handleTrackerLink}
        trackerType={selectedTrackerType}
      />

      <CustomConfirm
        isOpen={showAddToCalendarConfirm}
        onClose={() => setShowAddToCalendarConfirm(false)}
        onConfirm={handleAddToCalendar}
        title="Add to Calendar"
        message="This appointment will be added to your device calendar."
        confirmText="Add"
        type="info"
      />

      {showCampaignDetail && appointment.campaignReference && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden">
            <div className="relative">
              <img
                alt="Campaign"
                className="w-full h-64 object-cover object-top"
                src={appointment.campaignReference.thumbnail}
              />
              <button
                onClick={() => setShowCampaignDetail(false)}
                className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform shadow-lg"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                {appointment.campaignReference.title}
              </h3>
              <button
                onClick={() => setShowCampaignDetail(false)}
                className="w-full py-3 rounded-xl text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap bg-teal-500 hover:bg-teal-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-teal-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-fade-in">
          <div className="flex items-center gap-2">
            <i className="ri-check-line text-xl"></i>
            <span className="text-sm font-medium">{successMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentDetailPage;
