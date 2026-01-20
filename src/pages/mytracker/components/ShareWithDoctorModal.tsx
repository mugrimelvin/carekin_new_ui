import { useState } from 'react';

interface ShareWithDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: (options: ShareOptions) => void;
}

interface ShareOptions {
  doctorId: string;
  dateRange: '7d' | '30d' | '90d' | 'all';
  includeMood: boolean;
  includeJournal: boolean;
  includeSymptoms: boolean;
  includeInsights: boolean;
  message: string;
  allowOngoingAccess: boolean;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  hospital: string;
}

const ShareWithDoctorModal = ({ isOpen, onClose, onShare }: ShareWithDoctorModalProps) => {
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [includeMood, setIncludeMood] = useState(true);
  const [includeJournal, setIncludeJournal] = useState(false);
  const [includeSymptoms, setIncludeSymptoms] = useState(true);
  const [includeInsights, setIncludeInsights] = useState(true);
  const [message, setMessage] = useState('');
  const [allowOngoingAccess, setAllowOngoingAccess] = useState(false);
  const [step, setStep] = useState<'select-doctor' | 'configure-share'>('select-doctor');

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Oncology',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20oncologist%20white%20coat%20confident%20warm%20smile%20medical%20office%20healthcare%20provider%20portrait&width=120&height=120&seq=doctor-sarah-001&orientation=squarish',
      hospital: 'Nairobi Hospital'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialty: 'Psychology',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20male%20psychologist%20therapist%20glasses%20friendly%20approachable%20office%20setting%20healthcare%20mental%20health%20portrait&width=120&height=120&seq=doctor-michael-002&orientation=squarish',
      hospital: 'Aga Khan University Hospital'
    },
    {
      id: '3',
      name: 'Dr. Amina Hassan',
      specialty: 'Internal Medicine',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20female%20doctor%20internal%20medicine%20hijab%20confident%20compassionate%20medical%20setting%20healthcare%20provider%20portrait&width=120&height=120&seq=doctor-amina-003&orientation=squarish',
      hospital: 'Kenyatta National Hospital'
    }
  ];

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 'select-doctor' && selectedDoctor) {
      setStep('configure-share');
    }
  };

  const handleShare = () => {
    if (!selectedDoctor) return;
    
    onShare({
      doctorId: selectedDoctor,
      dateRange,
      includeMood,
      includeJournal,
      includeSymptoms,
      includeInsights,
      message,
      allowOngoingAccess
    });
  };

  const getDateRangeLabel = () => {
    switch (dateRange) {
      case '7d': return 'Last 7 days';
      case '30d': return 'Last 30 days';
      case '90d': return 'Last 90 days';
      case 'all': return 'All time';
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      ></div>
      <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1 rounded-full bg-gray-300"></div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          {step === 'configure-share' && (
            <button
              onClick={() => setStep('select-doctor')}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </button>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">Share with Doctor</h2>
            <p className="text-sm text-gray-600">
              {step === 'select-doctor' ? 'Choose your healthcare provider' : 'Configure what to share'}
            </p>
          </div>
        </div>

        {/* Step 1: Select Doctor */}
        {step === 'select-doctor' && (
          <div className="space-y-3 mb-6">
            {doctors.map((doctor) => (
              <button
                key={doctor.id}
                onClick={() => setSelectedDoctor(doctor.id)}
                className={`w-full p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedDoctor === doctor.id
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={doctor.avatar}
                    alt={doctor.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div className="flex-1 text-left">
                    <p className="text-base font-semibold text-gray-900">{doctor.name}</p>
                    <p className="text-sm text-gray-600">{doctor.specialty}</p>
                    <p className="text-xs text-gray-500">{doctor.hospital}</p>
                  </div>
                  {selectedDoctor === doctor.id && (
                    <i className="ri-check-circle-fill text-2xl text-pink-500"></i>
                  )}
                </div>
              </button>
            ))}

            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-pink-300 hover:text-pink-500 cursor-pointer whitespace-nowrap">
              + Add New Healthcare Provider
            </button>
          </div>
        )}

        {/* Step 2: Configure Share */}
        {step === 'configure-share' && (
          <div className="space-y-6 mb-6">
            {/* Selected Doctor */}
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-2">Sharing with</p>
              <div className="flex items-center gap-3">
                <img
                  src={doctors.find(d => d.id === selectedDoctor)?.avatar}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {doctors.find(d => d.id === selectedDoctor)?.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {doctors.find(d => d.id === selectedDoctor)?.specialty}
                  </p>
                </div>
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="text-sm font-semibold text-gray-900 mb-3 block">Date Range</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: '7d', label: 'Last 7 days' },
                  { value: '30d', label: 'Last 30 days' },
                  { value: '90d', label: 'Last 90 days' },
                  { value: 'all', label: 'All time' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setDateRange(option.value as any)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      dateRange === option.value
                        ? 'bg-pink-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Selection */}
            <div>
              <label className="text-sm font-semibold text-gray-900 mb-3 block">What to Share</label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">😊</span>
                    <span className="text-sm font-medium text-gray-900">Mood Check-ins</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeMood}
                    onChange={(e) => setIncludeMood(e.target.checked)}
                    className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <i className="ri-book-open-line text-xl text-purple-600"></i>
                    <span className="text-sm font-medium text-gray-900">Journal Entries</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeJournal}
                    onChange={(e) => setIncludeJournal(e.target.checked)}
                    className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <i className="ri-heart-pulse-line text-xl text-pink-600"></i>
                    <span className="text-sm font-medium text-gray-900">Symptom Logs</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeSymptoms}
                    onChange={(e) => setIncludeSymptoms(e.target.checked)}
                    className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <i className="ri-lightbulb-line text-xl text-orange-600"></i>
                    <span className="text-sm font-medium text-gray-900">AI Insights</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeInsights}
                    onChange={(e) => setIncludeInsights(e.target.checked)}
                    className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                  />
                </label>
              </div>
            </div>

            {/* Message to Doctor */}
            <div>
              <label className="text-sm font-semibold text-gray-900 mb-3 block">
                Message to Doctor (Optional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Add a note for your healthcare provider..."
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                rows={3}
              />
              <p className="text-xs text-gray-500 mt-2 text-right">{message.length}/500</p>
            </div>

            {/* Ongoing Access */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowOngoingAccess}
                  onChange={(e) => setAllowOngoingAccess(e.target.checked)}
                  className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500 mt-0.5"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 mb-1">
                    Allow ongoing access
                  </p>
                  <p className="text-xs text-gray-600">
                    Your doctor will automatically receive new entries as you add them. You can revoke access anytime from Settings.
                  </p>
                </div>
              </label>
            </div>

            {/* Privacy Notice */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <i className="ri-shield-check-line text-green-600 text-xl"></i>
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Your privacy is protected</p>
                  <p className="text-xs text-gray-600">
                    Only the selected data from {getDateRangeLabel().toLowerCase()} will be shared. Your doctor cannot access other information without your permission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          {step === 'select-doctor' ? (
            <button
              onClick={handleNext}
              disabled={!selectedDoctor}
              className={`flex-1 py-3 rounded-xl font-semibold cursor-pointer whitespace-nowrap ${
                selectedDoctor
                  ? 'bg-pink-500 text-white hover:bg-pink-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleShare}
              className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
            >
              <i className="ri-share-line"></i>
              Share Report
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default ShareWithDoctorModal;
