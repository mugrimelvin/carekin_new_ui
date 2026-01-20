import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SelectProviderStep from '../components/SelectProviderStep';
import SelectDateTimeStep from '../components/SelectDateTimeStep';
import DetailsStep from '../components/DetailsStep';
import ConfirmationStep from '../components/ConfirmationStep';

const NewAppointmentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we should skip provider step (coming from search modal)
  const skipProviderStep = location.state?.skipProviderStep || false;
  const initialProvider = location.state?.selectedProvider || location.state?.campaignData || null;
  
  const [currentStep, setCurrentStep] = useState(skipProviderStep && initialProvider ? 2 : 1);
  const [selectedProvider, setSelectedProvider] = useState(initialProvider);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [notes, setNotes] = useState('');
  const [appointmentId] = useState(`apt-${Date.now()}`); // Generate unique ID

  const handleProviderSelect = (provider: any) => {
    setSelectedProvider(provider);
    setCurrentStep(2);
  };

  const handleDateTimeSelect = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setCurrentStep(3);
  };

  const handleDetailsSubmit = (type: string, notesText: string) => {
    setAppointmentType(type);
    setNotes(notesText);
    setCurrentStep(4);
  };

  const handleViewAppointment = () => {
    // Navigate to the appointment detail page with the new appointment ID
    navigate(`/appointments/detail/${appointmentId}`);
  };

  const handleBackToAppointments = () => {
    navigate('/appointments');
  };

  return (
    <div className="min-h-screen bg-white">
      {currentStep === 1 && (
        <SelectProviderStep onSelect={handleProviderSelect} onBack={() => navigate('/appointments')} />
      )}
      {currentStep === 2 && (
        <SelectDateTimeStep
          provider={selectedProvider}
          onSelect={handleDateTimeSelect}
          onBack={() => {
            if (skipProviderStep) {
              navigate('/appointments');
            } else {
              setCurrentStep(1);
            }
          }}
        />
      )}
      {currentStep === 3 && (
        <DetailsStep
          onSubmit={handleDetailsSubmit}
          onBack={() => setCurrentStep(2)}
        />
      )}
      {currentStep === 4 && (
        <ConfirmationStep
          provider={selectedProvider}
          date={selectedDate}
          time={selectedTime}
          appointmentType={appointmentType}
          notes={notes}
          onViewAppointment={handleViewAppointment}
          onBackToAppointments={handleBackToAppointments}
        />
      )}
    </div>
  );
};

export default NewAppointmentPage;
