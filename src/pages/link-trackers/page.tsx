import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';

interface Tracker {
  id: string;
  type: 'mood' | 'journal' | 'symptom';
  title: string;
  date: string;
  preview: string;
  icon: string;
  color: string;
}

const LinkTrackersPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get('id');

  const [selectedTrackers, setSelectedTrackers] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'mood' | 'journal' | 'symptom' | 'all'>('all');
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock appointment data
  const appointment = {
    id: appointmentId || '1',
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Oncology',
    date: '2024-01-25',
    time: '10:00 AM'
  };

  const trackers: Tracker[] = [
    {
      id: '1',
      type: 'mood',
      title: 'Feeling Hopeful',
      date: '2024-01-15',
      preview: 'Energy level: 7/10',
      icon: 'ri-emotion-happy-line',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      id: '2',
      type: 'journal',
      title: 'Finding Strength in Small Victories',
      date: '2024-01-15',
      preview: 'Today was a good day. I managed to complete my morning routine...',
      icon: 'ri-book-open-line',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: '3',
      type: 'symptom',
      title: 'Fatigue',
      date: '2024-01-14',
      preview: 'Severity: Moderate',
      icon: 'ri-heart-pulse-line',
      color: 'bg-rose-100 text-rose-600'
    },
    {
      id: '4',
      type: 'mood',
      title: 'Anxious but Optimistic',
      date: '2024-01-13',
      preview: 'Energy level: 5/10',
      icon: 'ri-emotion-normal-line',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      id: '5',
      type: 'journal',
      title: 'Preparing for Treatment',
      date: '2024-01-12',
      preview: 'Tomorrow is my next treatment session. Feeling nervous but ready...',
      icon: 'ri-book-open-line',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: '6',
      type: 'symptom',
      title: 'Nausea',
      date: '2024-01-12',
      preview: 'Severity: Mild',
      icon: 'ri-heart-pulse-line',
      color: 'bg-rose-100 text-rose-600'
    },
    {
      id: '7',
      type: 'mood',
      title: 'Grateful',
      date: '2024-01-11',
      preview: 'Energy level: 8/10',
      icon: 'ri-emotion-happy-line',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      id: '8',
      type: 'symptom',
      title: 'Headache',
      date: '2024-01-10',
      preview: 'Severity: Mild',
      icon: 'ri-heart-pulse-line',
      color: 'bg-rose-100 text-rose-600'
    }
  ];

  const filteredTrackers = activeTab === 'all' 
    ? trackers 
    : trackers.filter(t => t.type === activeTab);

  const toggleTracker = (trackerId: string) => {
    setSelectedTrackers(prev =>
      prev.includes(trackerId)
        ? prev.filter(id => id !== trackerId)
        : [...prev, trackerId]
    );
  };

  const handleLink = () => {
    if (selectedTrackers.length === 0) return;
    setShowSuccess(true);
    setTimeout(() => {
      navigate(`/appointments/detail?id=${appointmentId}`);
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-6">
      <TopHeader title="Link Trackers" showBack onBackClick={() => navigate(-1)} />

      <div className="px-4 pt-20 space-y-6">
        {/* Appointment Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-teal-600 mb-3">
            <i className="ri-calendar-event-line text-xl"></i>
            <span className="font-semibold">Appointment Details</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-user-line"></i>
              <span>{appointment.doctor} - {appointment.specialty}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-calendar-line"></i>
              <span>{formatDate(appointment.date)} at {appointment.time}</span>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <i className="ri-information-line text-blue-600 text-xl mt-0.5"></i>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900 mb-1">Why Link Trackers?</h4>
              <p className="text-sm text-blue-800">
                Share your mood, journal entries, and symptom logs with your doctor to help them 
                better understand your condition and provide personalized care.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All', count: trackers.length },
            { id: 'mood', label: 'Moods', count: trackers.filter(t => t.type === 'mood').length },
            { id: 'journal', label: 'Journals', count: trackers.filter(t => t.type === 'journal').length },
            { id: 'symptom', label: 'Symptoms', count: trackers.filter(t => t.type === 'symptom').length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Selected Count */}
        {selectedTrackers.length > 0 && (
          <div className="bg-teal-50 rounded-2xl p-4 border border-teal-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <i className="ri-checkbox-circle-line text-teal-600 text-xl"></i>
                <span className="font-semibold text-teal-900">
                  {selectedTrackers.length} tracker{selectedTrackers.length > 1 ? 's' : ''} selected
                </span>
              </div>
              <button
                onClick={() => setSelectedTrackers([])}
                className="text-teal-600 text-sm font-medium hover:text-teal-700"
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Trackers List */}
        <div className="space-y-3">
          {filteredTrackers.map(tracker => (
            <button
              key={tracker.id}
              onClick={() => toggleTracker(tracker.id)}
              className={`w-full bg-white rounded-2xl p-4 shadow-sm transition-all text-left ${
                selectedTrackers.includes(tracker.id)
                  ? 'ring-2 ring-teal-600'
                  : 'hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${tracker.color}`}>
                  <i className={`${tracker.icon} text-2xl`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{tracker.title}</h3>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedTrackers.includes(tracker.id)
                        ? 'bg-teal-600 border-teal-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedTrackers.includes(tracker.id) && (
                        <i className="ri-check-line text-white text-sm"></i>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-1">{tracker.preview}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <i className="ri-calendar-line"></i>
                      <span>{formatDate(tracker.date)}</span>
                    </div>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">
                      {tracker.type}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Link Button */}
        <div className="sticky bottom-6 bg-white rounded-2xl p-4 shadow-lg">
          <button
            onClick={handleLink}
            disabled={selectedTrackers.length === 0}
            className={`w-full px-6 py-4 rounded-xl font-semibold text-white transition-all whitespace-nowrap ${
              selectedTrackers.length > 0
                ? 'bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/30'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Link {selectedTrackers.length > 0 ? `${selectedTrackers.length} ` : ''}Tracker{selectedTrackers.length !== 1 ? 's' : ''} to Appointment
          </button>
        </div>

        {/* Privacy Notice */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <div className="flex items-start gap-3">
            <i className="ri-shield-check-line text-amber-600 text-xl mt-0.5"></i>
            <div className="flex-1">
              <h4 className="font-semibold text-amber-900 mb-1">Privacy Protected</h4>
              <p className="text-sm text-amber-800">
                Only the selected doctor will have access to your linked trackers. 
                You can unlink them anytime from your appointment details.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-4xl text-teal-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Trackers Linked!</h3>
            <p className="text-gray-600 mb-6">
              {selectedTrackers.length} tracker{selectedTrackers.length > 1 ? 's have' : ' has'} been successfully 
              linked to your appointment with {appointment.doctor}.
            </p>
            <div className="flex items-center justify-center gap-2 text-teal-600">
              <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkTrackersPage;