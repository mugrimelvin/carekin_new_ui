import { useState, useEffect } from 'react';

interface CustomDatePickerProps {
  value: string;
  onChange: (date: string) => void;
  minDate?: string;
  label?: string;
  showYearSelector?: boolean;
}

const CustomDatePicker = ({ value, onChange, minDate, label, showYearSelector = false }: CustomDatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null);
  const [showYearPicker, setShowYearPicker] = useState(false);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const minDateObj = minDate ? new Date(minDate) : null;
    
    if (minDateObj && newDate < minDateObj) {
      return;
    }

    setSelectedDate(newDate);
    const formattedDate = newDate.toISOString().split('T')[0];
    onChange(formattedDate);
    setIsOpen(false);
  };

  const handleYearSelect = (year: number) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth()));
    setShowYearPicker(false);
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const formatDisplayDate = (date: Date | null) => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isDateDisabled = (day: number) => {
    if (!minDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const minDateObj = new Date(minDate);
    return date < minDateObj;
  };

  const isToday = (day: number) => {
    const today = new Date();
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === selectedDate.toDateString();
  };

  const getYearRange = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = currentYear; i >= currentYear - 100; i--) {
      years.push(i);
    }
    return years;
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.custom-date-picker')) {
        setIsOpen(false);
        setShowYearPicker(false);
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
    <div className="custom-date-picker relative">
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
        <span className={selectedDate ? 'text-gray-900' : 'text-gray-400'}>
          {formatDisplayDate(selectedDate)}
        </span>
        <i className={`ri-calendar-line text-lg text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-gray-200 z-50 p-4">
          {!showYearPicker ? (
            <>
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={goToPreviousMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer active:scale-95"
                >
                  <i className="ri-arrow-left-s-line text-xl text-gray-600"></i>
                </button>
                <button
                  type="button"
                  onClick={() => showYearSelector && setShowYearPicker(true)}
                  className={`font-semibold text-gray-900 ${showYearSelector ? 'cursor-pointer hover:text-teal-600' : ''}`}
                >
                  {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </button>
                <button
                  type="button"
                  onClick={goToNextMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer active:scale-95"
                >
                  <i className="ri-arrow-right-s-line text-xl text-gray-600"></i>
                </button>
              </div>

              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {daysOfWeek.map(day => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentMonth).map((day, index) => (
                  <div key={index} className="aspect-square">
                    {day ? (
                      <button
                        type="button"
                        onClick={() => handleDateSelect(day)}
                        disabled={isDateDisabled(day)}
                        className={`w-full h-full rounded-lg text-sm font-medium transition-all cursor-pointer active:scale-95 ${
                          isSelected(day)
                            ? 'bg-teal-500 text-white'
                            : isToday(day)
                            ? 'bg-teal-50 text-teal-600'
                            : isDateDisabled(day)
                            ? 'text-gray-300 cursor-not-allowed'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {day}
                      </button>
                    ) : (
                      <div></div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Year Picker */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => setShowYearPicker(false)}
                  className="text-sm text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  <i className="ri-arrow-left-line mr-1"></i>
                  Back
                </button>
                <div className="font-semibold text-gray-900">Select Year</div>
                <div className="w-12"></div>
              </div>
              <div className="grid grid-cols-4 gap-2 max-h-64 overflow-y-auto">
                {getYearRange().map(year => (
                  <button
                    key={year}
                    type="button"
                    onClick={() => handleYearSelect(year)}
                    className={`py-2 rounded-lg text-sm font-medium transition-all cursor-pointer active:scale-95 ${
                      year === currentMonth.getFullYear()
                        ? 'bg-teal-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CustomDatePicker;
