import { useState } from 'react';

interface DetailsStepProps {
  onSubmit: (type: string, notes: string) => void;
  onBack: () => void;
}

const DetailsStep = ({ onSubmit, onBack }: DetailsStepProps) => {
  const [appointmentType, setAppointmentType] = useState('');
  const [notes, setNotes] = useState('');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const appointmentTypes = [
    'General Consultation',
    'Follow-up Consultation',
    'Annual Physical Exam',
    'Vaccination',
    'Dental Checkup',
    'Eye Examination',
    'Mental Health Consultation',
    'Specialist Consultation'
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4" style={{ paddingTop: '8px', paddingBottom: '8px' }}>
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-arrow-left-line text-2xl" style={{ color: '#003F7F' }}></i>
          </button>
          <h1 className="text-xl font-semibold" style={{ color: '#003F7F' }}>Appointment Details</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 py-6 space-y-6">
        {/* Appointment Type */}
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>
            Appointment Type *
          </label>
          <div className="relative">
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-left text-sm flex items-center justify-between cursor-pointer"
              style={{ color: appointmentType ? '#333333' : '#999999' }}
            >
              <span>{appointmentType || 'Select appointment type'}</span>
              <i className={`ri-arrow-${showTypeDropdown ? 'up' : 'down'}-s-line text-lg text-gray-400`}></i>
            </button>
            {showTypeDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto">
                {appointmentTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => {
                      setAppointmentType(type);
                      setShowTypeDropdown(false);
                    }}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 cursor-pointer"
                    style={{ color: '#333333' }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>
            Additional Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any specific concerns or information for the provider..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-pink-500"
            rows={4}
          />
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-sm font-semibold mb-3" style={{ color: '#003F7F' }}>Contact Information</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Phone Number</label>
              <input
                type="tel"
                value="+254 712 345 678"
                readOnly
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Email</label>
              <input
                type="email"
                value="user@example.com"
                readOnly
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Book Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={() => onSubmit(appointmentType, notes)}
          disabled={!appointmentType}
          className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap disabled:cursor-not-allowed"
          style={{
            backgroundColor: appointmentType ? '#FF1493' : '#CCCCCC'
          }}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DetailsStep;
