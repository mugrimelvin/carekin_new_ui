import { useState } from 'react';

interface RescheduleModalProps {
  onConfirm: (date: string, time: string) => void;
  onClose: () => void;
}

const RescheduleModal = ({ onConfirm, onClose }: RescheduleModalProps) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const dates = [
    'Nov 26, 2025',
    'Nov 27, 2025',
    'Nov 28, 2025',
    'Nov 29, 2025',
    'Dec 2, 2025',
    'Dec 3, 2025'
  ];

  const times = [
    '9:00 AM', '10:00 AM', '11:00 AM',
    '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose}></div>
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl w-[90%] max-w-sm p-6 z-50 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold" style={{ color: '#003F7F' }}>
            Reschedule Appointment
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <i className="ri-close-line text-2xl text-gray-600"></i>
          </button>
        </div>

        {/* Date Selection */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#003F7F' }}>Select Date</h4>
          <div className="grid grid-cols-2 gap-2">
            {dates.map(date => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className="py-2.5 px-3 rounded-lg text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
                style={{
                  backgroundColor: selectedDate === date ? '#FF1493' : '#F5F5F5',
                  color: selectedDate === date ? '#FFFFFF' : '#666666'
                }}
              >
                {date}
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold mb-3" style={{ color: '#003F7F' }}>Select Time</h4>
          <div className="grid grid-cols-3 gap-2">
            {times.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className="py-2.5 px-3 rounded-lg text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
                style={{
                  backgroundColor: selectedTime === time ? '#FF1493' : '#F5F5F5',
                  color: selectedTime === time ? '#FFFFFF' : '#666666'
                }}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => onConfirm(selectedDate, selectedTime)}
          disabled={!selectedDate || !selectedTime}
          className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap disabled:cursor-not-allowed"
          style={{
            backgroundColor: selectedDate && selectedTime ? '#FF1493' : '#CCCCCC'
          }}
        >
          Confirm Reschedule
        </button>
      </div>
    </>
  );
};

export default RescheduleModal;
