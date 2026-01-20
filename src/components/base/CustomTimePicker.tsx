import { useState, useEffect } from 'react';

interface CustomTimePickerProps {
  value: string;
  onChange: (time: string) => void;
  label?: string;
  availableSlots?: string[];
}

const CustomTimePicker = ({ value, onChange, label, availableSlots }: CustomTimePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultTimeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const timeSlots = availableSlots || defaultTimeSlots;

  const handleTimeSelect = (time: string) => {
    onChange(time);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.custom-time-picker')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="custom-time-picker relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm text-left flex items-center justify-between bg-white"
      >
        <span className={value ? 'text-gray-900' : 'text-gray-400'}>
          {value || 'Select time'}
        </span>
        <i className={`ri-time-line text-lg text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-gray-200 z-50 max-h-64 overflow-y-auto">
          <div className="p-2">
            {timeSlots.map((time) => (
              <button
                key={time}
                type="button"
                onClick={() => handleTimeSelect(time)}
                className={`w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all text-left cursor-pointer active:scale-95 ${
                  value === time
                    ? 'bg-teal-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomTimePicker;
