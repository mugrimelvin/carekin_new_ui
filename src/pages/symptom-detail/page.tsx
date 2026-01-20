import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import LinkAppointmentModal from '../appointments/components/LinkAppointmentModal';

export default function SymptomDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showLinkAppointmentModal, setShowLinkAppointmentModal] = useState(false);
  const [showMoodDetailModal, setShowMoodDetailModal] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Mock data
  const symptomLog = {
    id: id,
    date: new Date(2025, 0, 19, 9, 0),
    painRegions: [
      { name: 'Lower Back', intensity: 7, qualities: ['Dull', 'Aching', 'Throbbing'] }
    ],
    symptoms: {
      energy: 30,
      fatigue: ['Weakness', 'Difficulty concentrating'],
      digestive: ['Nausea', 'Bloating'],
      respiratory: [],
      neurological: ['Headache'],
      sleep: { hours: 5.5, quality: 2, issues: ['Trouble falling asleep', 'Woke frequently'] },
      other: []
    },
    medications: [
      { name: 'Metformin', dosage: '500mg', time: 'Morning', taken: true, takenAt: '8:30 AM' },
      { name: 'Lisinopril', dosage: '10mg', time: 'Morning', taken: false },
      { name: 'Metformin', dosage: '500mg', time: 'Evening', taken: true, takenAt: '7:15 PM' }
    ],
    sideEffects: ['Nausea', 'Dizziness'],
    triggers: ['Poor sleep', 'Stress'],
    notes: 'Woke up with severe lower back pain. Had trouble sleeping last night due to work stress. Pain got worse throughout the morning.',
    mood: { emoji: '😰', name: 'Anxious', intensity: 4 }
  };

  const handleLinkAppointment = (appointmentId: string) => {
    setSuccessMessage('Linked to appointment successfully!');
    setShowSuccessMessage(true);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <TopHeader />
      
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2">
          <i className="ri-check-line text-xl"></i>
          <span>{successMessage}</span>
        </div>
      )}
      
      <div className="pt-16 px-4 pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/symptom-history')} className="w-10 h-10 flex items-center justify-center">
            <i className="ri-arrow-left-line text-2xl text-gray-900"></i>
          </button>
          <h1 className="text-xl font-bold text-gray-900">Symptom Details</h1>
          <button className="w-10 h-10 flex items-center justify-center">
            <i className="ri-more-2-fill text-2xl text-gray-900"></i>
          </button>
        </div>

        {/* Date/Time */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-gray-500 mb-1">Logged on</p>
          <p className="text-lg font-semibold text-gray-900">
            {symptomLog.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-sm text-gray-600">{symptomLog.date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</p>
        </div>

        {/* Pain Summary */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pain Summary</h2>
          <div className="space-y-4">
            {symptomLog.painRegions.map((region, idx) => (
              <div key={idx} className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-gray-900">{region.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {region.intensity <= 2 ? '😐' : region.intensity <= 4 ? '😣' : region.intensity <= 6 ? '😖' : region.intensity <= 8 ? '😫' : '😱'}
                    </span>
                    <span className="text-lg font-bold text-red-600">{region.intensity}/10</span>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-red-500 h-3 rounded-full transition-all"
                      style={{ width: `${(region.intensity / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Pain Quality:</p>
                  <div className="flex flex-wrap gap-2">
                    {region.qualities.map(quality => (
                      <span key={quality} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                        {quality}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* General Symptoms */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">General Symptoms</h2>
          
          {/* Energy Level */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-900">Energy Level</h3>
              <span className="text-sm font-bold text-pink-500">{symptomLog.symptoms.energy}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div
                className="bg-pink-500 h-3 rounded-full"
                style={{ width: `${symptomLog.symptoms.energy}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">
              {symptomLog.symptoms.energy <= 20 ? '😴 Exhausted' : 
               symptomLog.symptoms.energy <= 40 ? '😐 Low energy' :
               symptomLog.symptoms.energy <= 60 ? '🙂 Moderate' :
               symptomLog.symptoms.energy <= 80 ? '😊 Good energy' : '⚡ Energized'}
            </p>
          </div>

          {/* Fatigue Symptoms */}
          {symptomLog.symptoms.fatigue.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Fatigue Symptoms</h3>
              <div className="flex flex-wrap gap-2">
                {symptomLog.symptoms.fatigue.map(symptom => (
                  <span key={symptom} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Digestive Symptoms */}
          {symptomLog.symptoms.digestive.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Digestive Symptoms</h3>
              <div className="flex flex-wrap gap-2">
                {symptomLog.symptoms.digestive.map(symptom => (
                  <span key={symptom} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Neurological Symptoms */}
          {symptomLog.symptoms.neurological.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Neurological Symptoms</h3>
              <div className="flex flex-wrap gap-2">
                {symptomLog.symptoms.neurological.map(symptom => (
                  <span key={symptom} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sleep Quality */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Sleep Quality</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Hours Slept:</span>
                <span className="text-sm font-semibold text-gray-900">{symptomLog.symptoms.sleep.hours} hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Quality:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <i key={star} className={`ri-star-${symptomLog.symptoms.sleep.quality >= star ? 'fill' : 'line'} text-lg ${
                      symptomLog.symptoms.sleep.quality >= star ? 'text-yellow-400' : 'text-gray-300'
                    }`}></i>
                  ))}
                </div>
              </div>
              {symptomLog.symptoms.sleep.issues.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm text-gray-700 mb-2">Issues:</p>
                  <div className="flex flex-wrap gap-2">
                    {symptomLog.symptoms.sleep.issues.map(issue => (
                      <span key={issue} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                        {issue}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Medications */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Medications</h2>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="space-y-3">
              {symptomLog.medications.map((med, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      med.taken ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      {med.taken && <i className="ri-check-line text-white text-sm"></i>}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{med.name} {med.dosage}</p>
                      <p className="text-xs text-gray-500">{med.time}</p>
                      {med.taken && med.takenAt && (
                        <p className="text-xs text-green-600">Taken at {med.takenAt}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Compliance:</span> {symptomLog.medications.filter(m => m.taken).length}/{symptomLog.medications.length} medications taken
              </p>
            </div>

            {symptomLog.sideEffects.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-semibold text-gray-900 mb-2">Side Effects:</p>
                <div className="flex flex-wrap gap-2">
                  {symptomLog.sideEffects.map(effect => (
                    <span key={effect} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                      {effect}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Triggers & Context */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Triggers & Context</h2>
          <div className="bg-gray-50 rounded-xl p-4">
            {symptomLog.triggers.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-900 mb-2">Triggers:</p>
                <div className="flex flex-wrap gap-2">
                  {symptomLog.triggers.map(trigger => (
                    <span key={trigger} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                      {trigger}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {symptomLog.notes && (
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Notes:</p>
                <p className="text-sm text-gray-700 leading-relaxed">{symptomLog.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Insights */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">💡 Related Insights</h2>
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="text-sm text-gray-900 mb-3">
              You've written about sleep struggles 5 times this month. Consider tracking your sleep patterns more closely.
            </p>
            <button
              onClick={() => navigate('/mytracker')}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
            >
              View Sleep Tracking →
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => navigate(`/symptom-tracker?edit=${id}`)}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <i className="ri-edit-line text-2xl text-pink-500"></i>
              <span className="text-xs font-medium text-gray-900 text-center">Edit Entry</span>
            </button>
            <button
              onClick={() => setShowMoodDetailModal(true)}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <i className="ri-line-chart-line text-2xl text-pink-500"></i>
              <span className="text-xs font-medium text-gray-900 text-center">View Moods</span>
            </button>
            <button
              onClick={() => setShowLinkAppointmentModal(true)}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <i className="ri-calendar-line text-2xl text-pink-500"></i>
              <span className="text-xs font-medium text-gray-900 text-center">Link Appointment</span>
            </button>
          </div>
        </div>
      </div>

      <BottomNavigation />

      {/* Link Appointment Modal */}
      <LinkAppointmentModal
        isOpen={showLinkAppointmentModal}
        onClose={() => setShowLinkAppointmentModal(false)}
        onLink={handleLinkAppointment}
      />

      {/* Mood Detail Modal (without CTA buttons) */}
      {showMoodDetailModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowMoodDetailModal(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full bg-gray-300"></div>
            </div>
            
            <h3 className="text-lg font-bold mb-4 text-gray-900">Your Mood</h3>

            <div className="mb-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div 
                      className="w-16 h-16 rounded-full p-0.5"
                      style={{ backgroundColor: '#9333EA' }}
                    >
                      <img
                        src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20healthcare%20patient&width=144&height=144&seq=symptom-mood-profile-001&orientation=squarish"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover border-2 border-white"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                      <div 
                        className="absolute inset-0 rounded-full"
                        style={{ border: '2px solid #9333EA', backgroundColor: 'white' }}
                      ></div>
                      <span className="text-base relative z-10">{symptomLog.mood?.emoji}</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="relative bg-gray-100 rounded-xl rounded-tl-sm p-4">
                    <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                    
                    <p className="text-xs font-medium mb-2">
                      <span className="text-gray-900">You're </span>
                      <span style={{ color: '#9333EA' }}>{symptomLog.mood?.name}</span>
                    </p>
                    <p className="text-sm text-gray-800 leading-relaxed">Feeling this way today</p>
                  </div>
                  
                  <div className="flex items-center justify-between gap-4 px-1 mt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">Intensity:</span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <div
                            key={level}
                            className={`rounded-full ${level <= (symptomLog.mood?.intensity || 0) ? 'w-2 h-2' : 'w-1.5 h-1.5'}`}
                            style={{
                              backgroundColor: level <= (symptomLog.mood?.intensity || 0)
                                ? level <= 2 ? '#93C5FD' : level <= 3 ? '#60A5FA' : level <= 4 ? '#FB923C' : '#EF4444'
                                : '#E5E7EB'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowMoodDetailModal(false)}
              className="w-full py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer"
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
}