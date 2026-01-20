import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';

const AppointmentCancelPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get('id');

  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherReason, setOtherReason] = useState<string>('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock appointment data
  const appointment = {
    id: appointmentId || '1',
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Oncology',
    date: '2024-01-25',
    time: '10:00 AM',
    hospital: 'Nairobi Hospital',
    type: 'Follow-up Consultation'
  };

  const cancellationReasons = [
    { id: 'schedule_conflict', label: 'Schedule Conflict', icon: 'ri-calendar-close-line' },
    { id: 'feeling_better', label: 'Feeling Better', icon: 'ri-heart-pulse-line' },
    { id: 'financial', label: 'Financial Reasons', icon: 'ri-money-dollar-circle-line' },
    { id: 'found_alternative', label: 'Found Alternative Care', icon: 'ri-hospital-line' },
    { id: 'emergency', label: 'Emergency Situation', icon: 'ri-alarm-warning-line' },
    { id: 'other', label: 'Other Reason', icon: 'ri-more-line' }
  ];

  const handleCancel = () => {
    if (!selectedReason) return;
    setShowConfirmation(false);
    setShowSuccess(true);
    setTimeout(() => {
      navigate('/appointments');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-6">
      <TopHeader title="Cancel Appointment" showBack onBackClick={() => navigate(-1)} />

      <div className="px-4 pt-20 space-y-6">
        {/* Warning Banner */}
        <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200">
          <div className="flex items-start gap-3">
            <i className="ri-error-warning-line text-rose-600 text-2xl mt-0.5"></i>
            <div className="flex-1">
              <h4 className="font-semibold text-rose-900 mb-1">Important Notice</h4>
              <p className="text-sm text-rose-800">
                Cancelling this appointment may affect your healthcare continuity. 
                Consider rescheduling instead if possible.
              </p>
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-gray-900 mb-3">
            <i className="ri-calendar-event-line text-xl"></i>
            <span className="font-semibold">Appointment to Cancel</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-user-line"></i>
              <span>{appointment.doctor} - {appointment.specialty}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-stethoscope-line"></i>
              <span>{appointment.type}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-calendar-line"></i>
              <span>{new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-time-line"></i>
              <span>{appointment.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-hospital-line"></i>
              <span>{appointment.hospital}</span>
            </div>
          </div>
        </div>

        {/* Cancellation Reasons */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Reason for Cancellation</h3>
          <div className="space-y-2">
            {cancellationReasons.map((reason) => (
              <button
                key={reason.id}
                onClick={() => setSelectedReason(reason.id)}
                className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                  selectedReason === reason.id
                    ? 'bg-teal-50 border-2 border-teal-600'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                  selectedReason === reason.id ? 'bg-teal-600' : 'bg-gray-200'
                }`}>
                  <i className={`${reason.icon} text-xl ${
                    selectedReason === reason.id ? 'text-white' : 'text-gray-600'
                  }`}></i>
                </div>
                <span className={`flex-1 text-left font-medium ${
                  selectedReason === reason.id ? 'text-teal-900' : 'text-gray-700'
                }`}>
                  {reason.label}
                </span>
                {selectedReason === reason.id && (
                  <i className="ri-check-line text-xl text-teal-600"></i>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Other Reason Input */}
        {selectedReason === 'other' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Please specify your reason
            </label>
            <textarea
              value={otherReason}
              onChange={(e) => setOtherReason(e.target.value)}
              placeholder="Tell us why you're cancelling..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              rows={4}
              maxLength={300}
            />
            <div className="text-xs text-gray-400 mt-1 text-right">{otherReason.length}/300</div>
          </div>
        )}

        {/* Alternative Options */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3">Consider These Alternatives</h4>
          <div className="space-y-2">
            <button
              onClick={() => navigate(`/appointment-reschedule?id=${appointmentId}`)}
              className="w-full flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-blue-50 transition-colors"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-blue-600 rounded-lg">
                <i className="ri-calendar-event-line text-white text-xl"></i>
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900">Reschedule Instead</div>
                <div className="text-xs text-gray-500">Choose a different date and time</div>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400 text-xl"></i>
            </button>

            <button
              onClick={() => navigate('/chat')}
              className="w-full flex items-center gap-3 p-3 bg-white rounded-xl hover:bg-blue-50 transition-colors"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-purple-600 rounded-lg">
                <i className="ri-message-3-line text-white text-xl"></i>
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-900">Contact Doctor</div>
                <div className="text-xs text-gray-500">Discuss your concerns first</div>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400 text-xl"></i>
            </button>
          </div>
        </div>

        {/* Cancel Button */}
        <button
          onClick={() => setShowConfirmation(true)}
          disabled={!selectedReason || (selectedReason === 'other' && !otherReason.trim())}
          className={`w-full px-6 py-4 rounded-xl font-semibold text-white transition-all whitespace-nowrap ${
            selectedReason && (selectedReason !== 'other' || otherReason.trim())
              ? 'bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/30'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Cancel Appointment
        </button>

        {/* Cancellation Policy */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Cancellation Policy</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <i className="ri-checkbox-circle-line text-teal-600 mt-0.5"></i>
              <span>Free cancellation up to 24 hours before appointment</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-checkbox-circle-line text-teal-600 mt-0.5"></i>
              <span>Late cancellations may incur a fee</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-checkbox-circle-line text-teal-600 mt-0.5"></i>
              <span>Frequent cancellations may affect future bookings</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-error-warning-line text-3xl text-rose-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Confirm Cancellation
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to cancel this appointment? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                Go Back
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-3 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors whitespace-nowrap"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-4xl text-teal-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Appointment Cancelled</h3>
            <p className="text-gray-600 mb-6">
              Your appointment has been successfully cancelled. You can book a new appointment anytime.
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

export default AppointmentCancelPage;