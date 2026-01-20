import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';

const AppointmentReschedulePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get('id');

  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock appointment data
  const appointment = {
    id: appointmentId || '1',
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Oncology',
    currentDate: '2024-01-25',
    currentTime: '10:00 AM',
    hospital: 'Nairobi Hospital'
  };

  // Generate available dates (next 30 days)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' })
      });
    }
    return dates;
  };

  const availableDates = generateDates();

  const timeSlots = [
    '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const handleReschedule = () => {
    if (!selectedDate || !selectedTime) return;
    setShowSuccess(true);
    setTimeout(() => {
      navigate(`/appointments/detail?id=${appointmentId}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-6">
      <TopHeader title="Reschedule Appointment" showBack onBackClick={() => navigate(-1)} />

      <div className="px-4 pt-20 space-y-6">
        {/* Current Appointment Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-amber-600 mb-3">
            <i className="ri-calendar-event-line text-xl"></i>
            <span className="font-semibold">Current Appointment</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-user-line"></i>
              <span>{appointment.doctor} - {appointment.specialty}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-calendar-line"></i>
              <span>{new Date(appointment.currentDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-time-line"></i>
              <span>{appointment.currentTime}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <i className="ri-hospital-line"></i>
              <span>{appointment.hospital}</span>
            </div>
          </div>
        </div>

        {/* Reason for Rescheduling */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Reason for Rescheduling (Optional)
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Let us know why you need to reschedule..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
            rows={3}
            maxLength={200}
          />
          <div className="text-xs text-gray-400 mt-1 text-right">{reason.length}/200</div>
        </div>

        {/* Select New Date */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Select New Date</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {availableDates.map((date) => (
              <button
                key={date.date}
                onClick={() => setSelectedDate(date.date)}
                className={`flex-shrink-0 w-16 p-3 rounded-xl text-center transition-all ${
                  selectedDate === date.date
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <div className="text-xs font-medium mb-1">{date.day}</div>
                <div className="text-xl font-bold">{date.dayNum}</div>
                <div className="text-xs mt-1">{date.month}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Select New Time */}
        {selectedDate && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Select New Time</h3>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    selectedTime === time
                      ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* New Appointment Summary */}
        {selectedDate && selectedTime && (
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-4 border border-teal-200">
            <div className="flex items-center gap-2 text-teal-700 mb-3">
              <i className="ri-calendar-check-line text-xl"></i>
              <span className="font-semibold">New Appointment</span>
            </div>
            <div className="space-y-2 text-sm text-teal-900">
              <div className="flex items-center gap-2">
                <i className="ri-calendar-line"></i>
                <span className="font-medium">
                  {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <i className="ri-time-line"></i>
                <span className="font-medium">{selectedTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Button */}
        <button
          onClick={handleReschedule}
          disabled={!selectedDate || !selectedTime}
          className={`w-full px-6 py-4 rounded-xl font-semibold text-white transition-all whitespace-nowrap ${
            selectedDate && selectedTime
              ? 'bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/30'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Confirm Reschedule
        </button>

        {/* Cancellation Policy */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <div className="flex items-start gap-3">
            <i className="ri-information-line text-amber-600 text-xl mt-0.5"></i>
            <div className="flex-1">
              <h4 className="font-semibold text-amber-900 mb-1">Rescheduling Policy</h4>
              <p className="text-sm text-amber-800">
                You can reschedule your appointment up to 24 hours before the scheduled time. 
                Multiple reschedules may affect your booking priority.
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Rescheduled!</h3>
            <p className="text-gray-600 mb-6">
              Your appointment has been successfully rescheduled to {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {selectedTime}.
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

export default AppointmentReschedulePage;