import React, { useState } from 'react';

interface LinkAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLink: (appointmentId: string) => void;
}

const LinkAppointmentModal: React.FC<LinkAppointmentModalProps> = ({
  isOpen,
  onClose,
  onLink
}) => {
  const [selectedAppointment, setSelectedAppointment] = useState<string>('');

  // Mock appointments data
  const appointments = [
    { 
      id: 'apt1', 
      date: 'Dec 28, 2024', 
      time: '10:00 AM',
      doctor: 'Dr. Sarah Johnson',
      type: 'Follow-up Consultation'
    },
    { 
      id: 'apt2', 
      date: 'Jan 5, 2025', 
      time: '2:30 PM',
      doctor: 'Dr. Michael Chen',
      type: 'Routine Checkup'
    },
    { 
      id: 'apt3', 
      date: 'Jan 12, 2025', 
      time: '11:00 AM',
      doctor: 'Dr. Sarah Johnson',
      type: 'Lab Results Review'
    }
  ];

  const handleLink = () => {
    if (selectedAppointment) {
      onLink(selectedAppointment);
      setSelectedAppointment('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full bg-gray-300"></div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Link to Appointment</h3>
        <p className="text-sm text-gray-600 mb-4">
          Select an appointment to link this entry to
        </p>

        <div className="space-y-3 mb-6">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              onClick={() => setSelectedAppointment(apt.id)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedAppointment === apt.id
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 mb-1">{apt.type}</p>
                  <p className="text-xs text-gray-600 mb-1">{apt.doctor}</p>
                  <p className="text-xs text-gray-500">{apt.date} at {apt.time}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ml-3 ${
                  selectedAppointment === apt.id
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300'
                }`}>
                  {selectedAppointment === apt.id && (
                    <i className="ri-check-line text-white text-sm"></i>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleLink}
            disabled={!selectedAppointment}
            className="flex-1 px-4 py-3 bg-pink-500 text-white rounded-xl font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Link Appointment
          </button>
        </div>
      </div>
    </>
  );
};

export default LinkAppointmentModal;
