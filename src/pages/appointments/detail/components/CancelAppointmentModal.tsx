import React from 'react';

interface CancelAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: {
    id: string;
    provider: string;
    date: string;
    time: string;
  };
  onConfirmCancel: () => void;
  onRescheduleInstead: () => void;
}

const CancelAppointmentModal: React.FC<CancelAppointmentModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onConfirmCancel,
  onRescheduleInstead,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-alert-line text-3xl text-red-500"></i>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
            Cancel Appointment?
          </h2>
          <p className="text-sm text-gray-600 text-center">
            Are you sure you want to cancel this appointment?
          </p>
        </div>

        {/* Appointment Info */}
        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="ri-user-line text-lg text-teal-600"></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{appointment.provider}</p>
                <p className="text-sm text-gray-600 mt-1">{appointment.date}</p>
                <p className="text-sm text-gray-600">{appointment.time}</p>
              </div>
            </div>
          </div>

          {/* Warning Message */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <div className="flex gap-3">
              <i className="ri-information-line text-amber-600 flex-shrink-0 mt-0.5"></i>
              <div>
                <p className="text-sm font-medium text-amber-900 mb-1">Cancellation Policy</p>
                <p className="text-xs text-amber-700">
                  Cancellations made less than 24 hours before the appointment may incur a fee. 
                  Consider rescheduling instead to avoid charges.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-100 px-6 py-4 space-y-3">
          <button
            onClick={onRescheduleInstead}
            className="w-full px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 transition-colors whitespace-nowrap"
          >
            Reschedule Instead
          </button>
          <button
            onClick={onConfirmCancel}
            className="w-full px-6 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors whitespace-nowrap"
          >
            Yes, Cancel Appointment
          </button>
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
          >
            Keep Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelAppointmentModal;
