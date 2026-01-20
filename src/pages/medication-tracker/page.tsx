
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  category: 'daily' | 'as-needed' | 'supplement';
  schedule: {
    times: string[];
    days?: string[];
    withFood?: boolean;
  };
  startDate: Date;
  endDate?: Date;
  refillDate?: Date;
  pillsRemaining?: number;
  prescriptionPhoto?: string;
  sideEffects: string[];
  effectiveness: number;
  notes: string;
}

interface DoseLog {
  medicationId: string;
  timestamp: Date;
  taken: boolean;
  skippedReason?: string;
  sideEffects?: string[];
}

const MedicationTrackerPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'today' | 'schedule' | 'history' | 'medications'>('today');
  const [showAddMedication, setShowAddMedication] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [showDoseModal, setShowDoseModal] = useState(false);
  const [selectedDose, setSelectedDose] = useState<any>(null);

  // Mock data
  const medications: Medication[] = [
    {
      id: '1',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      category: 'daily',
      schedule: {
        times: ['08:00', '20:00'],
        withFood: true,
      },
      startDate: new Date('2024-01-01'),
      pillsRemaining: 45,
      refillDate: new Date('2025-01-15'),
      sideEffects: [],
      effectiveness: 8,
      notes: 'Take with meals to reduce stomach upset',
    },
    {
      id: '2',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      category: 'daily',
      schedule: {
        times: ['08:00'],
        withFood: false,
      },
      startDate: new Date('2024-01-01'),
      pillsRemaining: 28,
      refillDate: new Date('2025-01-20'),
      sideEffects: [],
      effectiveness: 9,
      notes: 'For blood pressure management',
    },
    {
      id: '3',
      name: 'Ibuprofen',
      dosage: '400mg',
      frequency: 'As needed',
      category: 'as-needed',
      schedule: {
        times: [],
        withFood: true,
      },
      startDate: new Date('2024-01-01'),
      sideEffects: [],
      effectiveness: 7,
      notes: 'For pain relief, max 3 times per day',
    },
    {
      id: '4',
      name: 'Vitamin D3',
      dosage: '2000 IU',
      frequency: 'Once daily',
      category: 'supplement',
      schedule: {
        times: ['08:00'],
        withFood: false,
      },
      startDate: new Date('2024-01-01'),
      pillsRemaining: 60,
      sideEffects: [],
      effectiveness: 8,
      notes: 'Daily supplement',
    },
  ];

  const todaySchedule = [
    { time: '08:00', medications: ['Metformin 500mg', 'Lisinopril 10mg', 'Vitamin D3 2000 IU'], taken: true, takenAt: '08:15 AM' },
    { time: '12:00', medications: [], taken: false },
    { time: '20:00', medications: ['Metformin 500mg'], taken: false },
  ];

  const adherenceData = {
    today: 67,
    week: 85,
    month: 82,
    streak: 5,
  };

  const upcomingRefills = medications.filter(m => m.refillDate).sort((a, b) => 
    (a.refillDate?.getTime() || 0) - (b.refillDate?.getTime() || 0)
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'daily': return '#3B82F6';
      case 'as-needed': return '#F59E0B';
      case 'supplement': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'daily': return 'Daily';
      case 'as-needed': return 'As Needed';
      case 'supplement': return 'Supplement';
      default: return category;
    }
  };

  const handleTakeDose = (medication: string, time: string) => {
    setSelectedDose({ medication, time });
    setShowDoseModal(true);
  };

  const handleSkipDose = (reason: string) => {
    console.log('Dose skipped:', reason);
    setShowDoseModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pb-20">
      <TopHeader />

      <div className="pt-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Medication Tracker</h1>
                <p className="text-sm text-gray-600">Manage your medications and track adherence</p>
              </div>
              <button
                onClick={() => setShowAddMedication(true)}
                className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 cursor-pointer shadow-lg"
              >
                <i className="ri-add-line text-2xl"></i>
              </button>
            </div>

            {/* Adherence Stats */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-white/80 mb-1">Adherence Rate</p>
                  <p className="text-3xl font-bold">{adherenceData.month}%</p>
                  <p className="text-xs text-white/80">This month</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <p className="text-2xl font-bold">{adherenceData.streak}</p>
                      <p className="text-xs text-white/80">day streak</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/10 rounded-lg p-2 text-center">
                  <p className="text-lg font-bold">{adherenceData.today}%</p>
                  <p className="text-xs text-white/80">Today</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2 text-center">
                  <p className="text-lg font-bold">{adherenceData.week}%</p>
                  <p className="text-xs text-white/80">This week</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2 text-center">
                  <p className="text-lg font-bold">{medications.length}</p>
                  <p className="text-xs text-white/80">Active meds</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-gray-200">
            {(['today', 'schedule', 'history', 'medications'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-5 py-3 rounded-t-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all"
                style={{
                  color: activeTab === tab ? '#3B82F6' : '#666666',
                  borderBottom: activeTab === tab ? '3px solid #3B82F6' : '3px solid transparent',
                }}
              >
                {tab === 'today' && '📅 Today'}
                {tab === 'schedule' && '⏰ Schedule'}
                {tab === 'history' && '📊 History'}
                {tab === 'medications' && '💊 Medications'}
              </button>
            ))}
          </div>

          {/* TODAY TAB */}
          {activeTab === 'today' && (
            <div className="space-y-6">
              {/* Today's Schedule */}
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Doses</h2>
                <div className="space-y-3">
                  {todaySchedule.map((slot, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border-2 ${
                        slot.taken ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            slot.taken ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            <i className={`ri-${slot.taken ? 'check' : 'time'}-line text-white text-xl`}></i>
                          </div>
                          <div>
                            <p className="text-lg font-bold text-gray-900">{slot.time}</p>
                            {slot.taken && slot.takenAt && (
                              <p className="text-xs text-green-600">Taken at {slot.takenAt}</p>
                            )}
                          </div>
                        </div>
                        {!slot.taken && slot.medications.length > 0 && (
                          <button
                            onClick={() => handleTakeDose(slot.medications.join(', '), slot.time)}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 cursor-pointer whitespace-nowrap"
                          >
                            Mark Taken
                          </button>
                        )}
                      </div>
                      {slot.medications.length > 0 ? (
                        <div className="ml-15 space-y-1">
                          {slot.medications.map((med, idx) => (
                            <p key={idx} className="text-sm text-gray-700">• {med}</p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 ml-15">No medications scheduled</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowAddMedication(true)}
                  className="bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-add-circle-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">Add Medication</p>
                </button>

                <button
                  onClick={() => navigate('/symptom-tracker')}
                  className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-heart-pulse-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">Log Symptoms</p>
                </button>
              </div>

              {/* Upcoming Refills */}
              {upcomingRefills.length > 0 && (
                <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <i className="ri-alarm-warning-line text-orange-600 text-xl"></i>
                    <h3 className="text-lg font-bold text-gray-900">Upcoming Refills</h3>
                  </div>
                  <div className="space-y-2">
                    {upcomingRefills.slice(0, 3).map((med) => (
                      <div key={med.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{med.name} {med.dosage}</p>
                          <p className="text-xs text-gray-600">{med.pillsRemaining} pills remaining</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-orange-600">
                            {med.refillDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SCHEDULE TAB */}
          {activeTab === 'schedule' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Medication Schedule</h2>
                
                {/* Daily Schedule */}
                <div className="space-y-4">
                  {['Morning (6-10 AM)', 'Afternoon (12-2 PM)', 'Evening (6-8 PM)', 'Night (9-11 PM)'].map((period, index) => {
                    const periodMeds = medications.filter(m => {
                      if (index === 0) return m.schedule.times.some(t => parseInt(t.split(':')[0]) >= 6 && parseInt(t.split(':')[0]) <= 10);
                      if (index === 1) return m.schedule.times.some(t => parseInt(t.split(':')[0]) >= 12 && parseInt(t.split(':')[0]) <= 14);
                      if (index === 2) return m.schedule.times.some(t => parseInt(t.split(':')[0]) >= 18 && parseInt(t.split(':')[0]) <= 20);
                      return m.schedule.times.some(t => parseInt(t.split(':')[0]) >= 21 || parseInt(t.split(':')[0]) <= 23);
                    });

                    return (
                      <div key={period} className="border-l-4 border-blue-500 pl-4">
                        <h3 className="text-base font-bold text-gray-900 mb-2">{period}</h3>
                        {periodMeds.length > 0 ? (
                          <div className="space-y-2">
                            {periodMeds.map((med) => (
                              <div key={med.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                  <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: getCategoryColor(med.category) }}
                                  ></div>
                                  <div>
                                    <p className="text-sm font-semibold text-gray-900">{med.name} {med.dosage}</p>
                                    <p className="text-xs text-gray-600">
                                      {med.schedule.times.join(', ')}
                                      {med.schedule.withFood && ' • With food'}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => setSelectedMedication(med)}
                                  className="text-blue-500 hover:text-blue-600 cursor-pointer"
                                >
                                  <i className="ri-edit-line text-lg"></i>
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">No medications scheduled</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* As-Needed Medications */}
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">As-Needed Medications</h2>
                <div className="space-y-2">
                  {medications.filter(m => m.category === 'as-needed').map((med) => (
                    <div key={med.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{med.name} {med.dosage}</p>
                        <p className="text-xs text-gray-600">{med.notes}</p>
                      </div>
                      <button
                        onClick={() => handleTakeDose(med.name, 'now')}
                        className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-semibold hover:bg-orange-600 cursor-pointer whitespace-nowrap"
                      >
                        Take Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HISTORY TAB */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              {/* Adherence Chart */}
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Adherence Trends</h2>
                <div className="h-48 flex items-end justify-between gap-2">
                  {[85, 90, 78, 95, 88, 92, 85].map((value, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg transition-all hover:opacity-80"
                        style={{ height: `${value}%` }}
                      ></div>
                      <p className="text-xs text-gray-600 mt-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {[
                    { time: '8:15 AM', action: 'Took Metformin 500mg', status: 'taken' },
                    { time: '8:15 AM', action: 'Took Lisinopril 10mg', status: 'taken' },
                    { time: '8:15 AM', action: 'Took Vitamin D3 2000 IU', status: 'taken' },
                    { time: 'Yesterday 8:00 PM', action: 'Skipped Metformin 500mg', status: 'skipped', reason: 'Forgot' },
                    { time: 'Yesterday 8:00 AM', action: 'Took Metformin 500mg', status: 'taken' },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.status === 'taken' ? 'bg-green-100' : 'bg-red-100'
                        }`}
                      >
                        <i
                          className={`ri-${activity.status === 'taken' ? 'check' : 'close'}-line text-lg ${
                            activity.status === 'taken' ? 'text-green-600' : 'text-red-600'
                          }`}
                        ></i>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-600">
                          {activity.time}
                          {activity.reason && ` • ${activity.reason}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side Effects Tracking */}
              <div className="bg-white rounded-2xl p-5 border-2 border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Side Effects Log</h2>
                <div className="space-y-3">
                  {[
                    { date: 'Today', medication: 'Metformin', effect: 'Mild nausea', severity: 'Mild' },
                    { date: 'Yesterday', medication: 'Lisinopril', effect: 'Dizziness', severity: 'Moderate' },
                  ].map((log, index) => (
                    <div key={index} className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold text-gray-900">{log.medication}</p>
                        <span
                          className="px-2 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: log.severity === 'Mild' ? '#FEF3C7' : '#FED7AA',
                            color: log.severity === 'Mild' ? '#92400E' : '#9A3412',
                          }}
                        >
                          {log.severity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-1">{log.effect}</p>
                      <p className="text-xs text-gray-500">{log.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MEDICATIONS TAB */}
          {activeTab === 'medications' && (
            <div className="space-y-6">
              {/* Category Filters */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {['All', 'Daily', 'As Needed', 'Supplements'].map((filter) => (
                  <button
                    key={filter}
                    className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap bg-blue-100 text-blue-700 hover:bg-blue-200"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Medications List */}
              <div className="space-y-3">
                {medications.map((med) => (
                  <div
                    key={med.id}
                    onClick={() => setSelectedMedication(med)}
                    className="bg-white rounded-2xl p-5 border-2 border-gray-200 cursor-pointer hover:border-blue-300 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{med.name}</h3>
                          <span
                            className="px-2 py-1 rounded-full text-xs font-semibold"
                            style={{
                              backgroundColor: `${getCategoryColor(med.category)}20`,
                              color: getCategoryColor(med.category),
                            }}
                          >
                            {getCategoryLabel(med.category)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{med.dosage} • {med.frequency}</p>
                        {med.schedule.withFood && (
                          <p className="text-xs text-gray-500">🍽️ Take with food</p>
                        )}
                      </div>
                      <button className="text-blue-500 hover:text-blue-600">
                        <i className="ri-arrow-right-s-line text-xl"></i>
                      </button>
                    </div>

                    {/* Effectiveness Rating */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-600">Effectiveness</span>
                        <span className="text-xs font-bold text-blue-600">{med.effectiveness}/10</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${med.effectiveness * 10}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Refill Info */}
                    {med.pillsRemaining !== undefined && (
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="text-xs text-gray-600">Pills Remaining</p>
                          <p className="text-sm font-bold text-gray-900">{med.pillsRemaining}</p>
                        </div>
                        {med.refillDate && (
                          <div className="text-right">
                            <p className="text-xs text-gray-600">Refill Date</p>
                            <p className="text-sm font-bold text-orange-600">
                              {med.refillDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dose Confirmation Modal */}
      {showDoseModal && selectedDose && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowDoseModal(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full bg-gray-300"></div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Dose</h3>
            <p className="text-sm text-gray-600 mb-6">{selectedDose.medication}</p>

            <div className="space-y-3 mb-6">
              <button
                onClick={() => {
                  console.log('Dose taken');
                  setShowDoseModal(false);
                }}
                className="w-full py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 cursor-pointer whitespace-nowrap"
              >
                ✓ Taken
              </button>

              <button
                onClick={() => handleSkipDose('Forgot')}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer whitespace-nowrap"
              >
                Skip - Forgot
              </button>

              <button
                onClick={() => handleSkipDose('Side effects')}
                className="w-full py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer whitespace-nowrap"
              >
                Skip - Side Effects
              </button>

              <button
                onClick={() => setShowDoseModal(false)}
                className="w-full py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      )}

      <BottomNavigation />
    </div>
  );
};

export default MedicationTrackerPage;
