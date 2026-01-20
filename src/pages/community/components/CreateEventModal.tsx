import { useState } from 'react';
import CustomAlert from '../../../components/base/CustomAlert';

interface CreateEventModalProps {
  onClose: () => void;
}

const CreateEventModal = ({ onClose }: CreateEventModalProps) => {
  const [eventTitle, setEventTitle] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventStartTime, setEventStartTime] = useState('');
  const [eventEndTime, setEventEndTime] = useState('');
  const [isVirtual, setIsVirtual] = useState(false);
  const [eventLocation, setEventLocation] = useState('');
  const [virtualPlatform, setVirtualPlatform] = useState<'google' | 'zoom' | ''>('');
  const [virtualLink, setVirtualLink] = useState('');
  const [eventFee, setEventFee] = useState('');
  const [maxAttendees, setMaxAttendees] = useState('');
  const [eventImage, setEventImage] = useState('');
  const [requiresRegistration, setRequiresRegistration] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleCreateEvent = () => {
    if (eventTitle.trim() && eventDescription.trim() && eventDate && eventStartTime && eventEndTime) {
      if (isVirtual && !virtualLink.trim()) {
        setAlertMessage('Please provide a virtual meeting link');
        setShowAlert(true);
        return;
      }
      if (!isVirtual && !eventLocation.trim()) {
        setAlertMessage('Please provide an event location');
        setShowAlert(true);
        return;
      }
      
      console.log('Event created:', {
        eventTitle,
        eventDescription,
        eventDate,
        eventStartTime,
        eventEndTime,
        isVirtual,
        eventLocation,
        virtualPlatform,
        virtualLink,
        eventFee,
        maxAttendees,
        eventImage,
        requiresRegistration
      });
      
      onClose();
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex flex-col">
        {/* Header */}
        <div 
          className="bg-white px-4 py-3 flex items-center gap-3"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
        >
          <button onClick={onClose} className="cursor-pointer active:scale-95 transition-transform">
            <i className="ri-close-line text-2xl" style={{ color: '#003F7F' }}></i>
          </button>
          <h1 className="text-lg font-bold" style={{ color: '#003F7F' }}>Create Event</h1>
        </div>

        <div className="flex-1 overflow-y-auto bg-white p-4 pb-24 no-scrollbar">
          {/* Event Image */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Event Image</label>
            <label className="w-full h-40 border-2 border-dashed rounded-2xl flex items-center justify-center cursor-pointer" style={{ borderColor: '#E0E0E0' }}>
              {eventImage ? (
                <img src={eventImage} alt="Event" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <div className="text-center">
                  <i className="ri-image-add-line text-4xl text-gray-400"></i>
                  <p className="text-xs text-gray-500 mt-2">Upload event image</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setEventImage(URL.createObjectURL(file));
                  }
                }}
                className="hidden"
              />
            </label>
          </div>

          {/* Event Title */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Event Title</label>
            <input
              type="text"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="Enter event title"
              className="w-full px-4 py-3 border rounded-2xl text-sm"
              style={{ borderColor: '#E0E0E0', outline: 'none' }}
              maxLength={100}
            />
          </div>

          {/* Event Description */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Description</label>
            <textarea
              value={eventDescription}
              onChange={(e) => {
                setEventDescription(e.target.value);
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 200) + 'px';
              }}
              placeholder="Describe your event..."
              className="w-full px-4 py-3 border rounded-2xl text-sm resize-none"
              style={{ borderColor: '#E0E0E0', outline: 'none', minHeight: '100px', maxHeight: '200px', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              maxLength={500}
            />
            <p className="text-xs text-gray-400 mt-1">{eventDescription.length}/500</p>
          </div>

          {/* Date */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Date</label>
            <div className="relative">
              <button
                onClick={() => setShowDatePicker(!showDatePicker)}
                className="w-full px-4 py-3 border rounded-2xl text-sm text-left flex items-center justify-between"
                style={{ borderColor: '#E0E0E0', outline: 'none' }}
              >
                <span className={eventDate ? 'text-gray-900' : 'text-gray-400'}>
                  {eventDate || 'Select date'}
                </span>
                <i className="ri-calendar-line text-gray-400"></i>
              </button>
              {showDatePicker && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 p-4">
                  {/* Month/Year Navigation */}
                  <div className="flex items-center justify-between mb-3">
                    <button
                      onClick={() => {
                        if (currentMonth === 0) {
                          setCurrentMonth(11);
                          setCurrentYear(currentYear - 1);
                        } else {
                          setCurrentMonth(currentMonth - 1);
                        }
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                    >
                      <i className="ri-arrow-left-s-line text-gray-600"></i>
                    </button>
                    <span className="text-sm font-semibold" style={{ color: '#003F7F' }}>
                      {months[currentMonth]} {currentYear}
                    </span>
                    <button
                      onClick={() => {
                        if (currentMonth === 11) {
                          setCurrentMonth(0);
                          setCurrentYear(currentYear + 1);
                        } else {
                          setCurrentMonth(currentMonth + 1);
                        }
                      }}
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                    >
                      <i className="ri-arrow-right-s-line text-gray-600"></i>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-2 mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                      <div key={idx} className="text-center text-xs font-semibold text-gray-600">{day}</div>
                    ))}
                    {Array.from({ length: getFirstDayOfMonth(currentMonth, currentYear) }, (_, i) => (
                      <div key={`empty-${i}`}></div>
                    ))}
                    {Array.from({ length: getDaysInMonth(currentMonth, currentYear) }, (_, i) => i + 1).map((date) => (
                      <button
                        key={date}
                        onClick={() => {
                          setSelectedDate(date);
                          setEventDate(`${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-${date.toString().padStart(2, '0')}`);
                          setShowDatePicker(false);
                        }}
                        className="aspect-square rounded-lg text-xs font-medium flex items-center justify-center"
                        style={{
                          backgroundColor: selectedDate === date ? '#FF1493' : 'white',
                          color: selectedDate === date ? 'white' : '#333',
                          border: selectedDate === date ? 'none' : '1px solid #E0E0E0'
                        }}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Start Time & End Time */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Start Time</label>
              <div className="relative">
                <button
                  onClick={() => setShowStartTimePicker(!showStartTimePicker)}
                  className="w-full px-4 py-3 border rounded-2xl text-sm text-left flex items-center justify-between"
                  style={{ borderColor: '#E0E0E0', outline: 'none' }}
                >
                  <span className={eventStartTime ? 'text-gray-900' : 'text-gray-400'}>
                    {eventStartTime || 'Start'}
                  </span>
                  <i className="ri-time-line text-gray-400"></i>
                </button>
                {showStartTimePicker && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'].map((time) => (
                      <button
                        key={time}
                        onClick={() => {
                          setEventStartTime(time);
                          setShowStartTimePicker(false);
                        }}
                        className="w-full px-3 py-2 text-xs text-left hover:bg-gray-50"
                        style={{ color: '#003F7F' }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>End Time</label>
              <div className="relative">
                <button
                  onClick={() => setShowEndTimePicker(!showEndTimePicker)}
                  className="w-full px-4 py-3 border rounded-2xl text-sm text-left flex items-center justify-between"
                  style={{ borderColor: '#E0E0E0', outline: 'none' }}
                >
                  <span className={eventEndTime ? 'text-gray-900' : 'text-gray-400'}>
                    {eventEndTime || 'End'}
                  </span>
                  <i className="ri-time-line text-gray-400"></i>
                </button>
                {showEndTimePicker && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                    {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'].map((time) => {
                      const isDisabled = eventStartTime && time <= eventStartTime;
                      return (
                        <button
                          key={time}
                          onClick={() => {
                            if (!isDisabled) {
                              setEventEndTime(time);
                              setShowEndTimePicker(false);
                            }
                          }}
                          disabled={isDisabled}
                          className="w-full px-3 py-2 text-xs text-left hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
                          style={{ color: isDisabled ? '#999' : '#003F7F' }}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Virtual Event Toggle */}
          <div className="mb-4">
            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div>
                <p className="text-sm font-semibold text-gray-900">Virtual Event</p>
                <p className="text-xs text-gray-500">Event will be held online</p>
              </div>
              <label className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  checked={isVirtual}
                  onChange={(e) => setIsVirtual(e.target.checked)}
                  className="opacity-0 w-0 h-0 peer"
                />
                <span className="absolute inset-0 rounded-full transition-all peer-checked:bg-pink-500 bg-gray-300"></span>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-6"></span>
              </label>
            </label>
          </div>

          {/* Virtual Platform Selection */}
          {isVirtual && (
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Virtual Platform</label>
              <div className="flex gap-3 mb-3">
                <button
                  onClick={() => setVirtualPlatform('google')}
                  className="flex-1 py-3 px-4 rounded-2xl border-2 flex items-center justify-center gap-2"
                  style={{
                    borderColor: virtualPlatform === 'google' ? '#FF1493' : '#E0E0E0',
                    backgroundColor: virtualPlatform === 'google' ? '#FFF0F8' : 'white'
                  }}
                >
                  <i className="ri-google-fill text-xl" style={{ color: '#4285F4' }}></i>
                  <span className="text-sm font-semibold">Google Meet</span>
                </button>
                <button
                  onClick={() => setVirtualPlatform('zoom')}
                  className="flex-1 py-3 px-4 rounded-2xl border-2 flex items-center justify-center gap-2"
                  style={{
                    borderColor: virtualPlatform === 'zoom' ? '#FF1493' : '#E0E0E0',
                    backgroundColor: virtualPlatform === 'zoom' ? '#FFF0F8' : 'white'
                  }}
                >
                  <i className="ri-vidicon-fill text-xl" style={{ color: '#2D8CFF' }}></i>
                  <span className="text-sm font-semibold">Zoom</span>
                </button>
              </div>
              <input
                type="url"
                value={virtualLink}
                onChange={(e) => setVirtualLink(e.target.value)}
                placeholder={`Enter ${virtualPlatform === 'google' ? 'Google Meet' : virtualPlatform === 'zoom' ? 'Zoom' : 'meeting'} link`}
                className="w-full px-4 py-3 border rounded-2xl text-sm"
                style={{ borderColor: '#E0E0E0', outline: 'none' }}
              />
            </div>
          )}

          {/* Physical Location */}
          {!isVirtual && (
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Location</label>
              <input
                type="text"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                placeholder="Enter event location"
                className="w-full px-4 py-3 border rounded-2xl text-sm"
                style={{ borderColor: '#E0E0E0', outline: 'none' }}
              />
            </div>
          )}

          {/* Event Fee */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Event Fee (Optional)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">KES</span>
              <input
                type="number"
                value={eventFee}
                onChange={(e) => setEventFee(e.target.value)}
                placeholder="0"
                className="w-full pl-16 pr-4 py-3 border rounded-2xl text-sm"
                style={{ borderColor: '#E0E0E0', outline: 'none' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Leave blank for free events</p>
          </div>

          {/* Max Attendees */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: '#003F7F' }}>Maximum Attendees (Optional)</label>
            <input
              type="number"
              value={maxAttendees}
              onChange={(e) => setMaxAttendees(e.target.value)}
              placeholder="Unlimited"
              className="w-full px-4 py-3 border rounded-2xl text-sm"
              style={{ borderColor: '#E0E0E0', outline: 'none' }}
            />
          </div>

          {/* Requires Registration Toggle */}
          <div className="mb-4">
            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div>
                <p className="text-sm font-semibold text-gray-900">Requires Registration</p>
                <p className="text-xs text-gray-500">Attendees must fill a registration form</p>
              </div>
              <label className="relative inline-block w-12 h-6">
                <input
                  type="checkbox"
                  checked={requiresRegistration}
                  onChange={(e) => setRequiresRegistration(e.target.checked)}
                  className="opacity-0 w-0 h-0 peer"
                />
                <span className="absolute inset-0 rounded-full transition-all peer-checked:bg-pink-500 bg-gray-300"></span>
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all peer-checked:translate-x-6"></span>
              </label>
            </label>
          </div>

          {/* Moderator Note */}
          <div className="p-4 rounded-2xl mb-4" style={{ backgroundColor: '#FFF0F8' }}>
            <div className="flex items-start gap-2">
              <i className="ri-information-line text-lg mt-0.5" style={{ color: '#FF1493' }}></i>
              <div>
                <p className="text-xs font-semibold mb-1" style={{ color: '#003F7F' }}>Moderator Note</p>
                <p className="text-xs text-gray-700">
                  As a group moderator, you can create events for your community. All group members will be notified about this event.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Button */}
        <div className="bg-white border-t border-gray-200 p-4">
          <button
            onClick={handleCreateEvent}
            disabled={!eventTitle.trim() || !eventDescription.trim() || !eventDate || !eventStartTime || !eventEndTime}
            className="w-full py-3 rounded-full text-sm font-semibold text-white"
            style={{
              backgroundColor: eventTitle.trim() && eventDescription.trim() && eventDate && eventStartTime && eventEndTime ? '#003F7F' : '#CCC'
            }}
          >
            Create Event
          </button>
        </div>

        {/* Dropdown Overlays - Click to close */}
        {showDatePicker && (
          <div 
            className="fixed inset-0 z-[5]" 
            onClick={() => setShowDatePicker(false)}
          ></div>
        )}
        {showStartTimePicker && (
          <div 
            className="fixed inset-0 z-[5]" 
            onClick={() => setShowStartTimePicker(false)}
          ></div>
        )}
        {showEndTimePicker && (
          <div 
            className="fixed inset-0 z-[5]" 
            onClick={() => setShowEndTimePicker(false)}
          ></div>
        )}
      </div>

      {showAlert && (
        <CustomAlert
          type="warning"
          message={alertMessage}
          onClose={() => setShowAlert(false)}
        />
      )}
    </>
  );
};

export default CreateEventModal;
