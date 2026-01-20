import { useState, useRef, useEffect } from 'react';

interface BookAppointmentModalProps {
  hcp: { name: string; image: string; specialty: string };
  campaignImage?: string;
  campaignCaption?: string;
  onClose: () => void;
}

const BookAppointmentModal = ({ hcp, campaignImage, campaignCaption, onClose }: BookAppointmentModalProps) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState('');
  const [reason, setReason] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showServicePicker, setShowServicePicker] = useState(false);
  const [showInsurancePicker, setShowInsurancePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [newAppointmentId, setNewAppointmentId] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      const lineHeight = 20;
      const maxHeight = lineHeight * 6;
      textareaRef.current.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    }
  }, [reason]);

  const services = [
    'General Consultation',
    'Health Screening',
    'Vaccination',
    'Laboratory Tests',
    'Specialist Consultation'
  ];

  const insuranceProviders = [
    'NHIF',
    'AAR Insurance',
    'Jubilee Insurance',
    'CIC Insurance',
    'Madison Insurance',
    'Self Pay'
  ];

  const availableTimes = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const fullyBookedDays = [5, 12, 19, 26];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const formatDate = (date: Date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  const handleDateSelect = (day: number) => {
    if (fullyBookedDays.includes(day)) return;
    const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(formatDate(selected));
    setShowDatePicker(false);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime || !selectedService || !selectedInsurance || !reason.trim()) {
      return;
    }

    // Generate a new appointment ID
    const appointmentId = `apt_${Date.now()}`;
    setNewAppointmentId(appointmentId);

    // Show confirmation modal
    setShowConfirmation(true);
  };

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
    onClose();
    
    // Navigate to link trackers screen with appointment ID
    setTimeout(() => {
      if (window.REACT_APP_NAVIGATE) {
        window.REACT_APP_NAVIGATE(`/link-trackers?appointmentId=${newAppointmentId}`);
      }
    }, 300);
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
            <i className="ri-check-line text-3xl" style={{ color: '#22C55E' }}></i>
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: '#1F2937' }}>Appointment Booked!</h3>
          <p className="text-sm" style={{ color: '#666666' }}>
            Your appointment with {hcp.name} has been confirmed. You'll receive a confirmation message shortly.
          </p>
        </div>
      </div>
    );
  }

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
        <div className="bg-white rounded-t-3xl w-full max-w-lg max-h-[90vh] flex flex-col">
          {/* Header */}
          <div
            className="bg-white px-6 py-4 flex items-center justify-between rounded-t-3xl"
            style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            <h2 className="text-lg font-bold" style={{ color: '#003F7F' }}>Book Appointment</h2>
            <button onClick={onClose} className="cursor-pointer active:scale-95 transition-transform">
              <i className="ri-close-line text-2xl" style={{ color: '#003F7F' }}></i>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto bg-white px-6 py-4 no-scrollbar">
            {/* Campaign Image Reference */}
            {campaignImage && (
              <div className="mb-6">
                <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>Regarding this ad</p>
                <div className="rounded-2xl overflow-hidden">
                  <img
                    alt="Campaign"
                    className="w-full h-48 object-cover object-top"
                    src={campaignImage}
                  />
                </div>
                {campaignCaption && (
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: '#9CA3AF' }}>
                    {campaignCaption}
                  </p>
                )}
              </div>
            )}

            {/* HCP Info */}
            <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl" style={{ backgroundColor: '#F9FAFB' }}>
              <img alt={hcp.name} className="w-12 h-12 rounded-full object-cover" src={hcp.image} />
              <div>
                <h3 className="text-sm font-semibold" style={{ color: '#1F2937' }}>{hcp.name}</h3>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>{hcp.specialty}</p>
              </div>
            </div>

            {/* Select Date */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Select Date</label>
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="w-full px-4 py-3 border-2 rounded-2xl text-sm text-left cursor-pointer active:scale-98 transition-transform flex items-center justify-between"
                style={{ borderColor: '#E0E0E0', color: selectedDate ? '#1F2937' : '#9CA3AF' }}
              >
                <span>{selectedDate || 'Choose a date'}</span>
                <i className="ri-calendar-line text-lg" style={{ color: '#FF1493' }}></i>
              </button>

              {showDatePicker && (
                <div className="mt-2 p-4 border-2 rounded-2xl" style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
                  {/* Month Navigation */}
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={handlePrevMonth}
                      className="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F3F4F6' }}
                    >
                      <i className="ri-arrow-left-s-line text-lg" style={{ color: '#003F7F' }}></i>
                    </button>
                    <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>
                      {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                    </span>
                    <button
                      onClick={handleNextMonth}
                      className="w-8 h-8 flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
                      style={{ backgroundColor: '#F3F4F6' }}
                    >
                      <i className="ri-arrow-right-s-line text-lg" style={{ color: '#003F7F' }}></i>
                    </button>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                      <div key={day} className="text-center text-xs font-semibold py-2" style={{ color: '#9CA3AF' }}>
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: startingDayOfWeek }).map((_, idx) => (
                      <div key={`empty-${idx}`}></div>
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const day = idx + 1;
                      const isFullyBooked = fullyBookedDays.includes(day);
                      const isSelected = selectedDate === formatDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
                      return (
                        <button
                          key={day}
                          onClick={() => handleDateSelect(day)}
                          disabled={isFullyBooked}
                          className={`aspect-square flex items-center justify-center text-sm rounded-lg cursor-pointer transition-all ${
                            isFullyBooked ? 'cursor-not-allowed' : 'active:scale-95'
                          }`}
                          style={{
                            backgroundColor: isSelected ? '#FF1493' : isFullyBooked ? '#F3F4F6' : '#FFFFFF',
                            color: isSelected ? '#FFFFFF' : isFullyBooked ? '#D1D5DB' : '#1F2937'
                          }}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Select Time */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Select Time</label>
              <button
                onClick={() => setShowTimePicker(!showTimePicker)}
                className="w-full px-4 py-3 border-2 rounded-2xl text-sm text-left cursor-pointer active:scale-98 transition-transform flex items-center justify-between"
                style={{ borderColor: '#E0E0E0', color: selectedTime ? '#1F2937' : '#9CA3AF' }}
              >
                <span>{selectedTime || 'Choose a time'}</span>
                <i className="ri-time-line text-lg" style={{ color: '#FF1493' }}></i>
              </button>

              {showTimePicker && (
                <div className="mt-2 p-3 border-2 rounded-2xl max-h-48 overflow-y-auto no-scrollbar" style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => {
                        setSelectedTime(time);
                        setShowTimePicker(false);
                      }}
                      className="w-full px-4 py-2 text-sm text-left rounded-lg cursor-pointer active:scale-98 transition-all mb-1"
                      style={{
                        backgroundColor: selectedTime === time ? '#FFF0F8' : '#FFFFFF',
                        color: selectedTime === time ? '#FF1493' : '#1F2937'
                      }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Select Service */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Select Service</label>
              <button
                onClick={() => setShowServicePicker(!showServicePicker)}
                className="w-full px-4 py-3 border-2 rounded-2xl text-sm text-left cursor-pointer active:scale-98 transition-transform flex items-center justify-between"
                style={{ borderColor: '#E0E0E0', color: selectedService ? '#1F2937' : '#9CA3AF' }}
              >
                <span>{selectedService || 'Choose a service'}</span>
                <i className="ri-arrow-down-s-line text-lg" style={{ color: '#FF1493' }}></i>
              </button>

              {showServicePicker && (
                <div className="mt-2 p-3 border-2 rounded-2xl" style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
                  {services.map((service) => (
                    <button
                      key={service}
                      onClick={() => {
                        setSelectedService(service);
                        setShowServicePicker(false);
                      }}
                      className="w-full px-4 py-2 text-sm text-left rounded-lg cursor-pointer active:scale-98 transition-all mb-1"
                      style={{
                        backgroundColor: selectedService === service ? '#FFF0F8' : '#FFFFFF',
                        color: selectedService === service ? '#FF1493' : '#1F2937'
                      }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Insurance Provider */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Insurance Provider</label>
              <button
                onClick={() => setShowInsurancePicker(!showInsurancePicker)}
                className="w-full px-4 py-3 border-2 rounded-2xl text-sm text-left cursor-pointer active:scale-98 transition-transform flex items-center justify-between"
                style={{ borderColor: '#E0E0E0', color: selectedInsurance ? '#1F2937' : '#9CA3AF' }}
              >
                <span>{selectedInsurance || 'Choose insurance provider'}</span>
                <i className="ri-arrow-down-s-line text-lg" style={{ color: '#FF1493' }}></i>
              </button>

              {showInsurancePicker && (
                <div className="mt-2 p-3 border-2 rounded-2xl" style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
                  {insuranceProviders.map((provider) => (
                    <button
                      key={provider}
                      onClick={() => {
                        setSelectedInsurance(provider);
                        setShowInsurancePicker(false);
                      }}
                      className="w-full px-4 py-2 text-sm text-left rounded-lg cursor-pointer active:scale-98 transition-all mb-1"
                      style={{
                        backgroundColor: selectedInsurance === provider ? '#FFF0F8' : '#FFFFFF',
                        color: selectedInsurance === provider ? '#FF1493' : '#1F2937'
                      }}
                    >
                      {provider}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reason */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Reason for Visit</label>
              <textarea
                ref={textareaRef}
                value={reason}
                onChange={(e) => {
                  if (e.target.value.length <= 300) {
                    setReason(e.target.value);
                  }
                }}
                placeholder="Briefly describe your reason for this appointment..."
                className="w-full px-4 py-3 border-2 rounded-2xl text-sm placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-colors resize-none overflow-hidden"
                style={{ 
                  borderColor: '#E0E0E0',
                  minHeight: '80px',
                  lineHeight: '20px'
                }}
                rows={1}
              />
              <div className="flex justify-end mt-1 px-1">
                <span className="text-xs" style={{ color: '#9CA3AF' }}>{reason.length}/300</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-white px-6 py-4 border-t" style={{ borderColor: '#F3F4F6' }}>
            <button
              onClick={handleSubmit}
              disabled={!selectedDate || !selectedTime || !selectedService || !selectedInsurance || !reason.trim()}
              className="w-full py-3 px-4 rounded-full font-semibold text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95"
              style={{
                backgroundColor: (selectedDate && selectedTime && selectedService && selectedInsurance && reason.trim()) ? '#FF1493' : '#E0E0E0',
                color: (selectedDate && selectedTime && selectedService && selectedInsurance && reason.trim()) ? '#FFFFFF' : '#9CA3AF',
                boxShadow: (selectedDate && selectedTime && selectedService && selectedInsurance && reason.trim()) ? '0 4px 12px rgba(255,20,147,0.3)' : 'none'
              }}
            >
              Confirm Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm mx-auto shadow-xl">
            <div className="p-6 text-center">
              {/* Success Icon */}
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#DEF7EC' }}>
                <i className="ri-check-line text-3xl" style={{ color: '#10B981' }}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-2" style={{ color: '#1F2937' }}>
                Appointment Booked!
              </h3>

              {/* Message */}
              <p className="text-sm mb-6" style={{ color: '#6B7280' }}>
                Your appointment has been successfully scheduled. We've sent a confirmation to your email.
              </p>

              {/* Button */}
              <button
                onClick={handleConfirmationClose}
                className="w-full py-3 px-4 rounded-full font-semibold text-sm whitespace-nowrap cursor-pointer transition-all active:scale-95"
                style={{
                  backgroundColor: '#FF1493',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 12px rgba(255,20,147,0.3)'
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BookAppointmentModal;
