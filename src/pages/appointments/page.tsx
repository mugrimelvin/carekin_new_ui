import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import { appointmentsData } from '../../mocks/appointments';
import ProviderSearchModal from './components/ProviderSearchModal';
import { useRealtimeSubscriptions } from '../../hooks/useRealtimeSubscriptions';
import { createClient } from '@supabase/supabase-js';
import Toast from '../../components/base/Toast';

const supabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_PUBLIC_SUPABASE_ANON_KEY
);

const AppointmentsPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [showProviderSearch, setShowProviderSearch] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState(appointmentsData);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Get current user
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      }
    };
    getUser();
  }, []);

  // Setup realtime subscriptions
  useRealtimeSubscriptions(userId, {
    onAppointmentUpdate: (appointment) => {
      console.log('Appointment updated:', appointment);
      
      // Update appointment in list
      setAppointments(prev => {
        const exists = prev.find(a => a.id === appointment.id);
        if (exists) {
          return prev.map(a => a.id === appointment.id ? { ...a, ...appointment } : a);
        }
        return [appointment, ...prev];
      });
      
      // Show toast notification
      if (appointment.status === 'confirmed') {
        setToastMessage(`Appointment with ${appointment.provider_name} confirmed!`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } else if (appointment.status === 'cancelled') {
        setToastMessage(`Appointment with ${appointment.provider_name} was cancelled`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    }
  });

  const tabs = ['Upcoming', 'Past', 'Cancelled'];

  const filteredAppointments = appointments.filter(apt => {
    if (activeTab === 'Upcoming') return apt.status === 'upcoming' || apt.status === 'confirmed' || apt.status === 'pending';
    if (activeTab === 'Past') return apt.status === 'past';
    if (activeTab === 'Cancelled') return apt.status === 'cancelled';
    return true;
  });

  const handleProviderSelect = (provider: any) => {
    setShowProviderSearch(false);
    // Navigate directly to date/time selection with the selected provider
    navigate('/appointments/new', { state: { selectedProvider: provider, skipProviderStep: true } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      <TopHeader onSearchClick={() => {}} />

      {/* Tabs */}
      <div 
        className="fixed left-0 right-0 bg-white z-30 px-4"
        style={{ 
          top: '44px',
          borderBottom: '1px solid #F3F5F7',
          paddingTop: '8px',
          paddingBottom: '8px'
        }}
      >
        <div 
          className="flex rounded-full w-full"
          style={{ backgroundColor: '#F5F5F5', padding: '4px' }}
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 rounded-full text-sm font-semibold cursor-pointer active:scale-95 transition-all whitespace-nowrap"
              style={{
                backgroundColor: activeTab === tab ? '#003F7F' : 'transparent',
                color: activeTab === tab ? '#FFFFFF' : '#666666',
                padding: '6px 0'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="pt-28 px-4">
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#F3F4F6' }}>
              <i className="ri-calendar-line text-4xl" style={{ color: '#9CA3AF' }}></i>
            </div>
            <h3 className="text-lg font-bold mb-2" style={{ color: '#1F2937' }}>No {activeTab} Appointments</h3>
            <p className="text-sm mb-6" style={{ color: '#9CA3AF' }}>
              {activeTab === 'Upcoming' ? 'Book your first appointment to get started' : `You have no ${activeTab.toLowerCase()} appointments`}
            </p>
            {activeTab === 'Upcoming' && (
              <button
                onClick={() => setShowProviderSearch(true)}
                className="px-6 py-3 rounded-full text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
                style={{ backgroundColor: '#003F7F' }}
              >
                Book Appointment
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                onClick={() => navigate(`/appointments/${appointment.id}`)}
                className="bg-white rounded-xl p-4 cursor-pointer active:scale-98 transition-all"
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <div className="flex gap-3">
                  <img
                    src={appointment.providerAvatar}
                    alt={appointment.providerName}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-sm font-bold truncate" style={{ color: '#003F7F' }}>
                        {appointment.providerName}
                      </h3>
                      <i className="ri-verified-badge-fill text-base flex-shrink-0" style={{ color: '#3B82F6' }}></i>
                    </div>
                    <p className="text-xs mb-2 truncate" style={{ color: '#666666' }}>
                      {appointment.appointmentType}
                    </p>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex items-center gap-1">
                        <i className="ri-calendar-line text-sm" style={{ color: '#9CA3AF' }}></i>
                        <span className="text-xs" style={{ color: '#666666' }}>
                          {appointment.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <i className="ri-time-line text-sm" style={{ color: '#9CA3AF' }}></i>
                        <span className="text-xs" style={{ color: '#666666' }}>
                          {appointment.time}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: 
                            appointment.status === 'upcoming' || appointment.status === 'confirmed' || appointment.status === 'pending' 
                              ? '#DBEAFE' 
                              : appointment.status === 'past' 
                              ? '#D1FAE5' 
                              : '#FEE2E2',
                          color: 
                            appointment.status === 'upcoming' || appointment.status === 'confirmed' || appointment.status === 'pending'
                              ? '#1E40AF' 
                              : appointment.status === 'past' 
                              ? '#065F46' 
                              : '#991B1B'
                        }}
                      >
                        {appointment.status === 'upcoming' || appointment.status === 'confirmed' || appointment.status === 'pending'
                          ? 'Upcoming' 
                          : appointment.status === 'past' 
                          ? 'Completed' 
                          : 'Cancelled'}
                      </span>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{ backgroundColor: '#F3F4F6', color: '#666666' }}
                      >
                        {appointment.appointmentType}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Book Appointment FAB */}
      <button
        onClick={() => setShowProviderSearch(true)}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-transform z-40"
        style={{ 
          backgroundColor: '#003F7F',
          boxShadow: '0 4px 12px rgba(0,63,127,0.3)'
        }}
      >
        <i className="ri-add-line text-white text-2xl"></i>
      </button>

      <BottomNavigation />

      {/* Provider Search Modal */}
      {showProviderSearch && (
        <ProviderSearchModal
          onClose={() => setShowProviderSearch(false)}
          onSelectProvider={handleProviderSelect}
        />
      )}

      {/* Toast Notification */}
      {showToast && (
        <Toast
          message={toastMessage}
          type="info"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default AppointmentsPage;
