import React, { useState } from 'react';
import CustomDatePicker from '../../../../components/base/CustomDatePicker';
import CustomTimePicker from '../../../../components/base/CustomTimePicker';

interface RescheduleAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: {
    id: string;
    provider: string;
    date: string;
    time: string;
  };
  onConfirm: (newDate: string, newTime: string, reason: string) => void;
}

const RescheduleAppointmentModal: React.FC<RescheduleAppointmentModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onConfirm,
}) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');

  const handleConfirm = () => {
    if (selectedDate && selectedTime && reason.trim()) {
      onConfirm(selectedDate, selectedTime, reason);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Reschedule Appointment</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer active:scale-95"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Current Appointment Info */}
          <div className="bg-teal-50 rounded-xl p-4">
            <p className="text-sm text-teal-700 font-medium mb-2">Current Appointment</p>
            <p className="text-sm text-gray-700">{appointment.provider}</p>
            <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
          </div>

          {/* Select New Date */}
          <CustomDatePicker
            value={selectedDate}
            onChange={setSelectedDate}
            minDate={new Date().toISOString().split('T')[0]}
            label="Select New Date"
          />

          {/* Select New Time */}
          <CustomTimePicker
            value={selectedTime}
            onChange={setSelectedTime}
            label="Select New Time"
          />

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for Rescheduling
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide a reason..."
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">{reason.length}/500 characters</p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedDate || !selectedTime || !reason.trim()}
            className="flex-1 px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer active:scale-95"
          >
            Confirm Reschedule
          </button>
        </div>
      </div>
    </div>
  );
};

export default RescheduleAppointmentModal;
