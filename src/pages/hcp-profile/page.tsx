import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const HCPProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'Profile Info');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [insurance, setInsurance] = useState('');
  const [notes, setNotes] = useState('');
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [showInsuranceDropdown, setShowInsuranceDropdown] = useState(false);
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showLinkTrackerModal, setShowLinkTrackerModal] = useState(false);

  const tabs = ['Profile Info', 'Services', 'Insurance', 'Media'];

  const hcp = {
    name: 'Dr. Jane Waithera',
    title: 'Oncologist',
    verified: true,
    avatar: 'https://readdy.ai/api/search-image?query=professional%20african%20female%20doctor%20portrait%20smiling%20warm%20friendly%20in%20white%20coat&width=200&height=200&seq=doc1&orientation=squarish',
    specialization: 'Oncology, Cancer Treatment',
    linkedin: 'https://linkedin.com/in/janewaithera',
    email: 'dr.waithera@healthplus.co.ke',
    phone: '+254 712 345 678',
    website: 'www.drwaithera.co.ke',
    location: 'Nairobi, Westlands Medical Center',
    about: 'Dr. Jane Waithera is a board-certified oncologist with over 15 years of experience in treating cancer patients. She specializes in chemotherapy, radiation therapy, and palliative care. Dr. Waithera is committed to providing personalized, compassionate care to all her patients.'
  };

  const services = [
    {
      id: 1,
      name: 'General Consultation',
      description: 'Comprehensive health assessment and medical advice',
      price: 3500,
      duration: '30 minutes'
    },
    {
      id: 2,
      name: 'Cancer Screening',
      description: 'Early detection tests and comprehensive cancer screening',
      price: 6500,
      duration: '45 minutes'
    },
    {
      id: 3,
      name: 'Follow-up Visit',
      description: 'Review of treatment progress and medication adjustment',
      price: 2500,
      duration: '20 minutes'
    }
  ];

  const insuranceProviders = [
    { name: 'AAR Insurance', icon: 'ri-shield-check-line' },
    { name: 'Britam', icon: 'ri-shield-check-line' },
    { name: 'CIC Insurance', icon: 'ri-shield-check-line' },
    { name: 'Jubilee Insurance', icon: 'ri-shield-check-line' },
    { name: 'Madison Insurance', icon: 'ri-shield-check-line' },
    { name: 'NHIF', icon: 'ri-shield-check-line' }
  ];

  const media = [
    {
      type: 'image',
      image: 'https://readdy.ai/api/search-image?query=modern%20medical%20clinic%20interior%20with%20examination%20room%20clean%20professional&width=400&height=320&seq=clinic1&orientation=landscape',
      caption: 'Consultation Room'
    },
    {
      type: 'image',
      image: 'https://readdy.ai/api/search-image?query=cancer%20treatment%20equipment%20in%20medical%20office%20professional%20setting&width=400&height=320&seq=clinic2&orientation=landscape',
      caption: 'Treatment Equipment'
    },
    {
      type: 'image',
      image: 'https://readdy.ai/api/search-image?query=medical%20waiting%20room%20modern%20comfortable%20design&width=400&height=320&seq=clinic3&orientation=landscape',
      caption: 'Waiting Area'
    },
    {
      type: 'video',
      image: 'https://readdy.ai/api/search-image?query=medical%20consultation%20doctor%20with%20patient%20professional%20setting&width=400&height=320&seq=clinic4&orientation=landscape',
      caption: 'Patient Consultation',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const bookedSlots = ['10:00 AM', '02:30 PM', '04:00 PM'];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const daysInMonth = getDaysInMonth(currentMonth);

  const handleBooking = () => {
    setShowBookingModal(false);
    setShowConfirmModal(true);
  };

  const handleConfirmBooking = () => {
    setShowConfirmModal(false);
    setShowLinkTrackerModal(true);
  };

  const handleLinkTrackers = () => {
    setShowLinkTrackerModal(false);
    navigate('/link-trackers');
  };

  const handleMessageClick = () => {
    setShowWarningModal(true);
  };

  const handleServiceMessage = () => {
    setShowWarningModal(true);
  };

  const handleMediaClick = (item: any) => {
    if (item.type === 'video') {
      window.open(item.videoUrl, '_blank');
    } else {
      setSelectedImage(item.image);
      setShowImageModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div 
        className="fixed top-0 left-0 right-0 bg-white z-50 px-4 py-2.5 flex items-center justify-between"
        style={{ borderBottom: '1px solid #E0E0E0' }}
      >
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-arrow-left-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
        <h1 className="text-base font-bold" style={{ color: '#003F7F' }}>HCP Profile</h1>
        <button 
          onClick={handleMessageClick}
          className="w-9 h-9 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
        >
          <i className="ri-message-3-line text-lg" style={{ color: '#003F7F' }}></i>
        </button>
      </div>

      {/* Profile Section */}
      <div className="pt-14 px-4 pb-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="relative">
            <img 
              src={hcp.avatar} 
              alt={hcp.name}
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold mb-0.5" style={{ color: '#003F7F' }}>{hcp.name}</h2>
            <p className="text-sm mb-2" style={{ color: '#666666' }}>{hcp.title}</p>
            <div 
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#E0F2FE' }}
            >
              <i className="ri-verified-badge-fill text-xs" style={{ color: '#0284C7' }}></i>
              <span className="text-xs font-medium" style={{ color: '#0284C7' }}>Trusted Service Provider</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div 
        className="sticky top-11 bg-white z-40 px-4 overflow-x-auto"
        style={{ borderBottom: '1px solid #F0F0F0' }}
      >
        <div className="flex">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 pb-3 text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{
                color: activeTab === tab ? '#FF1493' : '#9CA3AF',
                borderBottom: activeTab === tab ? '2px solid #FF1493' : 'none'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 pt-4">
        {/* Profile Info Tab */}
        {activeTab === 'Profile Info' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Specialization</h3>
              <p className="text-sm" style={{ color: '#666666' }}>{hcp.specialization}</p>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>LinkedIn</h3>
              <a 
                href={hcp.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm cursor-pointer"
                style={{ color: '#0077B5' }}
              >
                <i className="ri-linkedin-box-fill text-base"></i>
                <span>View LinkedIn Profile</span>
              </a>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Contact Information</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <i className="ri-mail-line text-base" style={{ color: '#FF1493' }}></i>
                  <span className="text-sm" style={{ color: '#666666' }}>{hcp.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-phone-line text-base" style={{ color: '#FF1493' }}></i>
                  <span className="text-sm" style={{ color: '#666666' }}>{hcp.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-global-line text-base" style={{ color: '#FF1493' }}></i>
                  <span className="text-sm" style={{ color: '#666666' }}>{hcp.website}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Location</h3>
              <div className="flex items-center gap-2">
                <i className="ri-map-pin-line text-base" style={{ color: '#FF1493' }}></i>
                <span className="text-sm" style={{ color: '#666666' }}>{hcp.location}</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>About</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>{hcp.about}</p>
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'Services' && (
          <div className="space-y-3">
            {services.map(service => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl p-4"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
              >
                <h3 className="text-sm font-bold mb-1" style={{ color: '#003F7F' }}>{service.name}</h3>
                <p className="text-xs mb-2" style={{ color: '#666666' }}>{service.description}</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <i className="ri-money-dollar-circle-line text-sm" style={{ color: '#003F7F' }}></i>
                    <span className="text-sm font-bold" style={{ color: '#003F7F' }}>KES {service.price.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-time-line text-sm" style={{ color: '#666666' }}></i>
                    <span className="text-xs" style={{ color: '#666666' }}>{service.duration}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={handleServiceMessage}
                    className="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                    style={{ border: '1px solid #003F7F', color: '#003F7F' }}
                  >
                    Message
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedService(service.name);
                      setShowBookingModal(true);
                    }}
                    className="px-4 py-2 rounded-full text-xs font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                    style={{ backgroundColor: '#FF1493' }}
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Insurance Tab */}
        {activeTab === 'Insurance' && (
          <div className="grid grid-cols-2 gap-3">
            {insuranceProviders.map((provider, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-4 text-center"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
              >
                <div 
                  className="w-16 h-16 rounded-full mx-auto mb-2 flex items-center justify-center"
                  style={{ backgroundColor: '#E0F2FE' }}
                >
                  <i className={provider.icon} style={{ color: '#003F7F', fontSize: '28px' }}></i>
                </div>
                <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>{provider.name}</p>
              </div>
            ))}
          </div>
        )}

        {/* Media Tab */}
        {activeTab === 'Media' && (
          <div className="grid grid-cols-2 gap-3">
            {media.map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden cursor-pointer active:scale-98 transition-transform"
                style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
                onClick={() => handleMediaClick(item)}
              >
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.caption}
                    className="w-full object-cover"
                    style={{ height: '160px' }}
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                        <i className="ri-play-fill text-2xl" style={{ color: '#003F7F' }}></i>
                      </div>
                    </div>
                  )}
                </div>
                <p className="text-xs text-center py-2" style={{ color: '#666666' }}>{item.caption}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div 
            className="bg-white rounded-t-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white z-10 px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: '#E0E0E0' }}>
              <h2 className="text-base font-bold" style={{ color: '#003F7F' }}>Book Appointment</h2>
              <button 
                onClick={() => setShowBookingModal(false)}
                className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <i className="ri-close-line text-xl" style={{ color: '#666666' }}></i>
              </button>
            </div>

            <div className="px-4 py-4 space-y-4">
              {/* Calendar */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <button 
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                  >
                    <i className="ri-arrow-left-s-line text-lg" style={{ color: '#003F7F' }}></i>
                  </button>
                  <h3 className="text-sm font-bold" style={{ color: '#003F7F' }}>
                    {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button 
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="w-8 h-8 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                  >
                    <i className="ri-arrow-right-s-line text-lg" style={{ color: '#003F7F' }}></i>
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div key={day} className="text-center text-xs font-semibold" style={{ color: '#9CA3AF' }}>
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {daysInMonth.map((date, index) => {
                    const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
                    const isFullyBooked = Math.random() > 0.7; // Simulate fully booked days
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    return (
                      <button
                        key={index}
                        onClick={() => !isPast && !isFullyBooked && setSelectedDate(date)}
                        disabled={isPast || isFullyBooked}
                        className="aspect-square rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-transform disabled:cursor-not-allowed"
                        style={{
                          backgroundColor: isSelected ? '#FF1493' : (isPast || isFullyBooked) ? '#F5F5F5' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : (isPast || isFullyBooked) ? '#D1D5DB' : '#1F2937',
                          border: !isSelected && !isPast && !isFullyBooked ? '1px solid #E0E0E0' : 'none'
                        }}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div>
                  <h3 className="text-sm font-bold mb-2" style={{ color: '#003F7F' }}>Available Times</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.filter(time => !bookedSlots.includes(time)).map(time => {
                      const isSelected = selectedTime === time;
                      return (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className="py-2 rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
                          style={{
                            backgroundColor: isSelected ? '#FF1493' : '#FFFFFF',
                            color: isSelected ? '#FFFFFF' : '#1F2937',
                            border: !isSelected ? '1px solid #E0E0E0' : 'none'
                          }}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Insurance */}
              <div className="relative">
                <label className="text-sm font-semibold mb-1.5 block" style={{ color: '#003F7F' }}>Insurance Provider</label>
                <button
                  onClick={() => setShowInsuranceDropdown(!showInsuranceDropdown)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border text-left flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
                  style={{ borderColor: '#E0E0E0', color: insurance ? '#1F2937' : '#9CA3AF' }}
                >
                  <span>{insurance || 'Select insurance provider'}</span>
                  <i className="ri-arrow-down-s-line"></i>
                </button>
                {showInsuranceDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowInsuranceDropdown(false)}></div>
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border z-20 max-h-48 overflow-y-auto" style={{ borderColor: '#E0E0E0', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                      {insuranceProviders.map(provider => (
                        <button
                          key={provider.name}
                          onClick={() => {
                            setInsurance(provider.name);
                            setShowInsuranceDropdown(false);
                          }}
                          className="w-full px-3 py-2.5 text-sm text-left cursor-pointer active:scale-98 transition-transform hover:bg-gray-50"
                          style={{ color: '#1F2937' }}
                        >
                          {provider.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Service */}
              <div className="relative">
                <label className="text-sm font-semibold mb-1.5 block" style={{ color: '#003F7F' }}>Select Service</label>
                <button
                  onClick={() => setShowServiceDropdown(!showServiceDropdown)}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border text-left flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
                  style={{ borderColor: '#E0E0E0', color: selectedService ? '#1F2937' : '#9CA3AF' }}
                >
                  <span>{selectedService || 'Choose a service'}</span>
                  <i className="ri-arrow-down-s-line"></i>
                </button>
                {showServiceDropdown && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowServiceDropdown(false)}></div>
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border z-20 max-h-48 overflow-y-auto" style={{ borderColor: '#E0E0E0', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                      {services.map(service => (
                        <button
                          key={service.id}
                          onClick={() => {
                            setSelectedService(service.name);
                            setShowServiceDropdown(false);
                          }}
                          className="w-full px-3 py-2.5 text-sm text-left cursor-pointer active:scale-98 transition-transform hover:bg-gray-50"
                          style={{ color: '#1F2937' }}
                        >
                          {service.name} - KES {service.price.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="text-sm font-semibold mb-1.5 block" style={{ color: '#003F7F' }}>Reason for Visit</label>
                <textarea 
                  value={notes}
                  onChange={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    setNotes(e.target.value);
                    target.style.height = 'auto';
                    const lineHeight = 20;
                    const maxHeight = lineHeight * 6;
                    target.style.height = Math.min(target.scrollHeight, maxHeight) + 'px';
                  }}
                  className="w-full px-3 py-2.5 rounded-xl text-sm border resize-none overflow-hidden"
                  style={{ borderColor: '#E0E0E0', minHeight: '80px', lineHeight: '20px' }}
                  placeholder="Brief description of your concern..."
                />
              </div>

              {/* Confirm Button */}
              <button 
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime || !selectedService}
                className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform disabled:opacity-50"
                style={{ backgroundColor: '#FF1493' }}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowConfirmModal(false)}
          ></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl z-[60] p-6 w-[90%] max-w-sm">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#D1FAE5' }}>
              <i className="ri-check-line text-3xl" style={{ color: '#22C55E' }}></i>
            </div>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>Appointment Booked!</h3>
            <p className="text-sm text-center mb-6" style={{ color: '#666666' }}>
              Your appointment has been successfully scheduled.
            </p>
            <button 
              onClick={handleConfirmBooking}
              className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform"
              style={{ backgroundColor: '#FF1493' }}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {/* Link Tracker Modal */}
      {showLinkTrackerModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowLinkTrackerModal(false)}
          ></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl z-[60] p-6 w-[90%] max-w-sm">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#FFF0F8' }}>
              <i className="ri-links-line text-3xl" style={{ color: '#FF1493' }}></i>
            </div>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>Link Your Trackers</h3>
            <p className="text-sm text-center mb-6" style={{ color: '#666666' }}>
              Link your Mood, Journal, and Symptom trackers for more personalized care during your clinical visit.
            </p>
            <div className="space-y-3">
              <button 
                onClick={handleLinkTrackers}
                className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform"
                style={{ backgroundColor: '#FF1493' }}
              >
                Link Trackers
              </button>
              <button 
                onClick={() => {
                  setShowLinkTrackerModal(false);
                  navigate('/appointments/detail', { state: { newAppointment: true } });
                }}
                className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-transform border"
                style={{ borderColor: '#E0E0E0', color: '#666666' }}
              >
                Skip for Now
              </button>
            </div>
          </div>
        </>
      )}

      {/* Warning Modal */}
      {showWarningModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={() => setShowWarningModal(false)}
          ></div>
          <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl z-[60] p-6 w-[90%] max-w-sm">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#FEF3C7' }}>
              <i className="ri-shield-line text-3xl" style={{ color: '#F59E0B' }}></i>
            </div>
            <h3 className="text-lg font-bold text-center mb-2" style={{ color: '#003F7F' }}>Important Notice</h3>
            <p className="text-sm text-center mb-6" style={{ color: '#666666' }}>
              Please do not share health records or sensitive medical information through this app. All such exchanges should be done in-person at the hospital or clinic for your safety and privacy.
            </p>
            <button 
              onClick={() => {
                setShowWarningModal(false);
                navigate('/chat', { 
                  state: { 
                    conversation: {
                      name: hcp.name,
                      avatar: hcp.avatar,
                      isHCP: true
                    },
                    startNewConversation: true
                  }
                });
              }}
              className="w-full py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform"
              style={{ backgroundColor: '#FF1493' }}
            >
              I Understand
            </button>
          </div>
        </>
      )}

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center" onClick={() => setShowImageModal(false)}>
          <button
            onClick={() => setShowImageModal(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center cursor-pointer active:scale-95 transition-transform z-10"
          >
            <i className="ri-close-line text-2xl text-white"></i>
          </button>
          <img 
            src={selectedImage} 
            alt="Full size"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default HCPProfilePage;
