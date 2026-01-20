interface ConfirmationStepProps {
  provider: any;
  date: string;
  time: string;
  appointmentType: string;
  notes: string;
  onViewAppointment: () => void;
  onBackToAppointments: () => void;
}

const ConfirmationStep = ({
  provider,
  date,
  time,
  appointmentType,
  notes,
  onViewAppointment,
  onBackToAppointments
}: ConfirmationStepProps) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Success Icon */}
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: '#E8F5E9' }}>
        <i className="ri-checkbox-circle-fill text-6xl" style={{ color: '#4CAF50' }}></i>
      </div>

      {/* Heading */}
      <h1 className="text-2xl font-bold mb-2 text-center" style={{ color: '#003F7F' }}>
        Appointment Booked!
      </h1>
      <p className="text-sm text-gray-500 text-center mb-8">
        Your appointment has been successfully scheduled
      </p>

      {/* Appointment Summary */}
      <div className="w-full max-w-sm bg-white border rounded-2xl p-6 mb-8" style={{ borderColor: '#E0E0E0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
        {/* Provider */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          <img
            alt={provider.name}
            className="w-14 h-14 rounded-full object-cover object-top"
            src={provider.avatar}
          />
          <div className="flex-1">
            <h3 className="text-base font-bold" style={{ color: '#003F7F' }}>{provider.name}</h3>
            <p className="text-sm text-gray-500">{provider.specialty}</p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <i className="ri-calendar-line text-lg" style={{ color: '#FF1493' }}></i>
            <div>
              <p className="text-xs text-gray-500">Date & Time</p>
              <p className="text-sm font-semibold" style={{ color: '#333333' }}>{date}, 2025 • {time}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <i className="ri-clipboard-line text-lg" style={{ color: '#FF1493' }}></i>
            <div>
              <p className="text-xs text-gray-500">Appointment Type</p>
              <p className="text-sm font-semibold" style={{ color: '#333333' }}>{appointmentType}</p>
            </div>
          </div>
          {notes && (
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-lg mt-0.5" style={{ color: '#FF1493' }}></i>
              <div>
                <p className="text-xs text-gray-500">Notes</p>
                <p className="text-sm" style={{ color: '#333333' }}>{notes}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reminder Info */}
      <div className="w-full max-w-sm bg-blue-50 rounded-xl p-4 mb-8">
        <div className="flex items-start gap-3">
          <i className="ri-notification-line text-lg mt-0.5" style={{ color: '#2196F3' }}></i>
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: '#2196F3' }}>Reminder Set</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              You'll receive a notification 24 hours and 1 hour before your appointment
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={onViewAppointment}
          className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ backgroundColor: '#FF1493' }}
        >
          View Appointment
        </button>
        <button
          onClick={onBackToAppointments}
          className="w-full py-3 rounded-full text-sm font-semibold border cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
          style={{ borderColor: '#E0E0E0', color: '#666666', backgroundColor: 'transparent' }}
        >
          Back to Appointments
        </button>
      </div>
    </div>
  );
};

export default ConfirmationStep;
