import { useState } from 'react';

interface SelectDateTimeStepProps {
  provider: any;
  onSelect: (date: string, time: string) => void;
  onBack: () => void;
}

const SelectDateTimeStep = ({ provider, onSelect, onBack }: SelectDateTimeStepProps) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [timePeriod, setTimePeriod] = useState<'morning' | 'afternoon' | 'evening'>('morning');

  const dates = [
    { date: 'Nov 25', day: 'Mon' },
    { date: 'Nov 26', day: 'Tue' },
    { date: 'Nov 27', day: 'Wed' },
    { date: 'Nov 28', day: 'Thu' },
    { date: 'Nov 29', day: 'Fri' },
    { date: 'Dec 2', day: 'Mon' },
    { date: 'Dec 3', day: 'Tue' }
  ];

  const timeSlots = {
    morning: ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM'],
    afternoon: ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM'],
    evening: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM']
  };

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
          <h1 className="text-xl font-semibold" style={{ color: '#003F7F' }}>Select Date & Time</h1>
          <div className="w-8"></div>
        </div>
      </div>

      {/* Provider Info */}
      <div className="px-4 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img
            alt={provider.name}
            className="w-12 h-12 rounded-full object-cover object-top"
            src={provider.avatar}
          />
          <div className="flex-1">
            <h3 className="text-base font-bold" style={{ color: '#003F7F' }}>{provider.name}</h3>
            <p className="text-sm text-gray-500">{provider.specialty}</p>
          </div>
        </div>
      </div>

      {/* Date Selection */}
      <div className="px-4 py-6">
        <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Select Date</h2>
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {dates.map(({ date, day }) => (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className="flex-shrink-0 w-20 py-3 rounded-xl cursor-pointer active:scale-95 transition-all"
              style={{
                backgroundColor: selectedDate === date ? '#FF1493' : '#F5F5F5',
                color: selectedDate === date ? '#FFFFFF' : '#666666'
              }}
            >
              <div className="text-xs font-semibold mb-1">{day}</div>
              <div className="text-sm font-bold">{date}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Time Period Filter */}
      <div className="px-4 pb-4">
        <div className="flex gap-2">
          {(['morning', 'afternoon', 'evening'] as const).map(period => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className="flex-1 py-2 rounded-lg text-sm font-semibold capitalize cursor-pointer active:scale-95 transition-all whitespace-nowrap"
              style={{
                backgroundColor: timePeriod === period ? '#FF1493' : '#F5F5F5',
                color: timePeriod === period ? '#FFFFFF' : '#666666'
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Time Slots */}
      <div className="px-4 pb-6">
        <h2 className="text-base font-bold mb-4" style={{ color: '#003F7F' }}>Available Times</h2>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots[timePeriod].map(time => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className="py-3 rounded-lg text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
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

      {/* Continue Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={() => onSelect(selectedDate, selectedTime)}
          disabled={!selectedDate || !selectedTime}
          className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap disabled:cursor-not-allowed"
          style={{
            backgroundColor: selectedDate && selectedTime ? '#FF1493' : '#CCCCCC'
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SelectDateTimeStep;
