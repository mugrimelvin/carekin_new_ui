import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import CustomSelect from '../../components/base/CustomSelect';
import CustomInput from '../../components/base/CustomInput';
import CustomCheckbox from '../../components/base/CustomCheckbox';

interface SymptomLog {
  id: string;
  date: Date;
  painSummary: string;
  painLevel: number;
  symptoms: string[];
  medicationCompliance: string;
  mood?: string;
  triggers: string[];
}

export default function SymptomHistoryPage() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'timeline' | 'calendar' | 'trends'>('timeline');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [showExportModal, setShowExportModal] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDateDetail, setShowDateDetail] = useState(false);

  // Mock data
  const symptomLogs: SymptomLog[] = [
    {
      id: '1',
      date: new Date(2025, 0, 19, 9, 0),
      painSummary: 'Pain in lower back',
      painLevel: 7,
      symptoms: ['Fatigue', 'Headache', 'Nausea'],
      medicationCompliance: '3/4 medications taken',
      mood: '😰',
      triggers: ['Poor sleep', 'Stress']
    },
    {
      id: '2',
      date: new Date(2025, 0, 18, 14, 30),
      painSummary: 'Pain in neck and shoulders',
      painLevel: 5,
      symptoms: ['Fatigue', 'Dizziness'],
      medicationCompliance: '4/4 medications taken',
      mood: '😐',
      triggers: ['Physical activity', 'Weather changes']
    },
    {
      id: '3',
      date: new Date(2025, 0, 17, 8, 15),
      painSummary: 'Pain in head',
      painLevel: 8,
      symptoms: ['Headache', 'Nausea', 'Vision changes'],
      medicationCompliance: '2/4 medications taken',
      mood: '😫',
      triggers: ['Poor sleep', 'Caffeine']
    },
    {
      id: '4',
      date: new Date(2025, 0, 16, 10, 0),
      painSummary: 'No significant pain',
      painLevel: 2,
      symptoms: ['Mild fatigue'],
      medicationCompliance: '4/4 medications taken',
      mood: '😊',
      triggers: ['Meditation/relaxation']
    },
    {
      id: '5',
      date: new Date(2025, 0, 15, 16, 45),
      painSummary: 'Pain in lower back and hips',
      painLevel: 6,
      symptoms: ['Fatigue', 'Stomach pain', 'Bloating'],
      medicationCompliance: '3/4 medications taken',
      mood: '😣',
      triggers: ['Food/diet', 'Stayed indoors']
    }
  ];

  // Helper function to get symptoms by date
  const getSymptomsByDate = (date: Date) => {
    return symptomLogs.filter(log => 
      log.date.getDate() === date.getDate() &&
      log.date.getMonth() === date.getMonth() &&
      log.date.getFullYear() === date.getFullYear()
    );
  };

  // Helper function to get color based on pain level
  const getDateColor = (date: Date) => {
    const logs = getSymptomsByDate(date);
    if (logs.length === 0) return 'bg-gray-200';
    
    const maxPainLevel = Math.max(...logs.map(log => log.painLevel));
    if (maxPainLevel >= 7) return 'bg-red-500';
    if (maxPainLevel >= 4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  // STATIC SYMPTOM CALENDAR DATA
  const symptomCalendarData = useMemo(() => {
    const data: { [key: string]: { painLevel: number; hasJournal: boolean } } = {};
    const today = new Date();
    
    for (let day = 1; day <= 31; day++) {
      const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
      if (currentDate > today) continue;
      
      const seed = day + selectedMonth.getMonth() * 100 + selectedMonth.getFullYear() * 10000;
      const random = Math.sin(seed) * 10000;
      const randomValue = random - Math.floor(random);
      
      if (randomValue > 0.7) continue;
      
      const painLevel = Math.floor(randomValue * 10) + 1;
      const hasJournal = (Math.sin(seed * 2) * 10000 % 1) > 0.4;
      
      const dateKey = `${selectedMonth.getFullYear()}-${selectedMonth.getMonth()}-${day}`;
      data[dateKey] = { painLevel, hasJournal };
    }
    
    return data;
  }, [selectedMonth]);

  const getSymptomForDate = (day: number) => {
    const dateKey = `${selectedMonth.getFullYear()}-${selectedMonth.getMonth()}-${day}`;
    return symptomCalendarData[dateKey] || null;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(selectedMonth);

  const renderCalendarView = () => {
    const days = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
      const logs = getSymptomsByDate(date);
      const color = getDateColor(date);
      
      days.push(
        <button
          key={day}
          onClick={() => {
            if (logs.length > 0) {
              // Show logs for this date
              alert(`${logs.length} symptom log(s) for ${date.toLocaleDateString()}`);
            }
          }}
          className="aspect-square p-2 flex flex-col items-center justify-center hover:bg-gray-50 rounded-lg relative"
        >
          <span className="text-sm font-medium text-gray-900">{day}</span>
          {logs.length > 0 && (
            <div className="flex gap-1 mt-1">
              {logs.map((_, index) => (
                <div key={index} className={`w-1.5 h-1.5 rounded-full ${color}`}></div>
              ))}
            </div>
          )}
        </button>
      );
    }
    
    return days;
  };

  const symptomFrequency = [
    { name: 'Fatigue', days: 25, color: 'bg-purple-500' },
    { name: 'Headache', days: 18, color: 'bg-blue-500' },
    { name: 'Pain', days: 15, color: 'bg-red-500' },
    { name: 'Nausea', days: 12, color: 'bg-green-500' },
    { name: 'Dizziness', days: 8, color: 'bg-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      <TopHeader />
      
      <div className="pt-16 px-4 pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/mytracker')} className="w-10 h-10 flex items-center justify-center">
            <i className="ri-arrow-left-line text-2xl text-gray-900"></i>
          </button>
          <h1 className="text-xl font-bold text-gray-900">Symptom History</h1>
          <button onClick={() => setShowExportModal(true)} className="w-10 h-10 flex items-center justify-center">
            <i className="ri-download-line text-2xl text-gray-900"></i>
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setViewMode('timeline')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold whitespace-nowrap ${
              viewMode === 'timeline' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            📊 Timeline
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold whitespace-nowrap ${
              viewMode === 'calendar' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            📅 Calendar
          </button>
          <button
            onClick={() => setViewMode('trends')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold whitespace-nowrap ${
              viewMode === 'trends' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            📈 Trends
          </button>
        </div>

        {/* Timeline View */}
        {viewMode === 'timeline' && (
          <div className="space-y-4">
            {/* Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <span className="text-sm font-medium text-gray-900">Filters</span>
              <i className={`ri-arrow-${showFilters ? 'up' : 'down'}-s-line text-xl text-gray-600`}></i>
            </button>

            {showFilters && (
              <div className="bg-gray-50 rounded-xl p-4 space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                    <option>Custom range</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Symptom Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                    <option>All symptoms</option>
                    <option>Pain only</option>
                    <option>Fatigue only</option>
                    <option>Digestive only</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Severity Threshold</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                    <option>All levels</option>
                    <option>Pain level 5+</option>
                    <option>Pain level 7+</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Sort By</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                    <option>Newest first</option>
                    <option>Oldest first</option>
                    <option>Highest pain first</option>
                  </select>
                </div>
              </div>
            )}

            {/* Symptom Log Entries */}
            <div className="space-y-4">
              {symptomLogs.map(log => (
                <div
                  key={log.id}
                  onClick={() => navigate(`/symptom-detail/${log.id}`)}
                  className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-pink-300 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-gray-500">
                        {log.date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <p className="text-xs text-gray-400">{log.date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</p>
                    </div>
                    {log.mood && (
                      <span className="text-2xl">{log.mood}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      log.painLevel >= 7 ? 'bg-red-100 text-red-700' :
                      log.painLevel >= 4 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      Pain: {log.painLevel}/10
                    </div>
                    <p className="text-sm font-medium text-gray-900">{log.painSummary}</p>
                  </div>

                  <div className="mb-2">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Symptoms:</span> {log.symptoms.slice(0, 3).join(', ')}
                      {log.symptoms.length > 3 && ` +${log.symptoms.length - 3} more`}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{log.medicationCompliance}</p>
                    {log.triggers.length > 0 && (
                      <div className="flex gap-1">
                        {log.triggers.slice(0, 2).map((trigger, triggerIdx) => (
                          <span key={triggerIdx} className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                            {trigger}
                          </span>
                        ))}
                        {log.triggers.length > 2 && (
                          <span className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                            +{log.triggers.length - 2}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Calendar View - REPLICATE SYMPTOMS CALENDAR */}
        {viewMode === 'calendar' && (
          <div>
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg"
              >
                <i className="ri-arrow-left-s-line text-2xl text-gray-900"></i>
              </button>
              <h2 className="text-lg font-bold text-gray-900">
                {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <button
                onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
                className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg"
              >
                <i className="ri-arrow-right-s-line text-2xl text-gray-900"></i>
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-500">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                  <div key={`empty-${index}`}></div>
                ))}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const symptom = getSymptomForDate(day);
                  const today = new Date();
                  const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
                  const isToday = day === today.getDate() && 
                                  selectedMonth.getMonth() === today.getMonth() &&
                                  selectedMonth.getFullYear() === today.getFullYear();
                  const isFuture = currentDate > today;
                  
                  const painColor = symptom 
                    ? symptom.painLevel >= 8 ? '#EF4444' : symptom.painLevel >= 5 ? '#F59E0B' : '#10B981'
                    : '#FFFFFF';
                  
                  return (
                    <button
                      key={day}
                      onClick={() => {
                        if (symptom) {
                          setSelectedDate(currentDate);
                          setShowDateDetail(true);
                        }
                      }}
                      className={`aspect-square p-2 flex flex-col items-center justify-center rounded-lg relative transition-transform ${
                        symptom ? 'hover:scale-105 cursor-pointer' : ''
                      }`}
                      style={{
                        backgroundColor: symptom ? `${painColor}20` : isFuture ? '#F9FAFB' : '#FFFFFF',
                        border: isToday && symptom ? `2px solid ${painColor}` : '1px solid #E5E7EB',
                        opacity: isFuture ? 0.4 : 1
                      }}
                    >
                      <span className="text-sm font-medium text-gray-900">{day}</span>
                      {symptom && (
                        <div className="flex items-center gap-0.5 mt-1">
                          <i className="ri-medicine-bottle-line text-xs" style={{ color: painColor }}></i>
                          <span className="text-xs font-bold" style={{ color: painColor }}>{symptom.painLevel}</span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Legend</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-700">High pain (8-10)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-sm text-gray-700">Moderate pain (5-7)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-700">Low pain (1-4)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trends View - REPLICATE SYMPTOM TRENDS */}
        {viewMode === 'trends' && (
          <div className="space-y-6">
            {/* Symptom Trends Graph */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Symptom Trends</h2>
              <p className="text-sm text-gray-500 mb-4">Pain intensity over time</p>
              
              {/* Line Graph */}
              <div className="relative h-48 bg-gray-50 rounded-xl p-4">
                <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid meet">
                  {/* Grid lines */}
                  {[0, 2, 4, 6, 8, 10].map((level) => (
                    <line
                      key={level}
                      x1="30"
                      y1={20 + (1 - level / 10) * 110}
                      x2="380"
                      y2={20 + (1 - level / 10) * 110}
                      stroke="#E5E7EB"
                      strokeWidth="1"
                    />
                  ))}
                  
                  {/* Data points and line */}
                  {[7, 5, 8, 6, 4, 7, 9, 6, 5, 7].map((intensity, index) => {
                    const x = 30 + (index / 9) * 350;
                    const y = 20 + (1 - intensity / 10) * 110;
                    const nextIntensity = index < 9 ? [7, 5, 8, 6, 4, 7, 9, 6, 5, 7][index + 1] : intensity;
                    const nextX = 30 + ((index + 1) / 9) * 350;
                    const nextY = 20 + (1 - nextIntensity / 10) * 110;
                    const color = intensity >= 8 ? '#EF4444' : intensity >= 5 ? '#F59E0B' : '#10B981';
                    const hasJournal = index % 3 === 0;
                    
                    return (
                      <g key={index}>
                        {/* Line to next point */}
                        {index < 9 && (
                          <line
                            x1={x}
                            y1={y}
                            x2={nextX}
                            y2={nextY}
                            stroke={color}
                            strokeWidth="2"
                          />
                        )}
                        {/* Point */}
                        <circle
                          cx={x}
                          cy={y}
                          r="4"
                          fill="white"
                          stroke={color}
                          strokeWidth="2"
                          className="cursor-pointer hover:r-6 transition-all"
                          onMouseEnter={() => {
                            setHoveredPoint({
                              painArea: 'Lower Back',
                              painType: 'Dull, Aching',
                              intensity: intensity,
                              symptoms: ['Fatigue', 'Headache'],
                              notes: 'Pain worse in the morning',
                              hasJournal: hasJournal,
                              date: `Day ${index + 1}`
                            });
                          }}
                          onMouseLeave={() => setHoveredPoint(null)}
                        />
                      </g>
                    );
                  })}
                </svg>
                
                {/* Tooltip */}
                {hoveredPoint && (
                  <div
                    className="absolute bg-white rounded-xl shadow-2xl p-4 z-10"
                    style={{
                      left: '50%',
                      top: '10px',
                      transform: 'translateX(-50%)',
                      maxWidth: '300px',
                      pointerEvents: 'none'
                    }}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">Pain Area:</span>
                        <span className="text-sm font-semibold text-gray-900">{hoveredPoint.painArea}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">Pain Type:</span>
                        <span className="text-sm text-gray-900">{hoveredPoint.painType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-500">Intensity:</span>
                        <span className="text-sm font-bold" style={{ 
                          color: hoveredPoint.intensity >= 8 ? '#EF4444' : hoveredPoint.intensity >= 5 ? '#F59E0B' : '#10B981'
                        }}>
                          {hoveredPoint.intensity}/10
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-gray-500">Symptoms:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {hoveredPoint.symptoms.map((symptom: string, symptomIdx: number) => (
                            <span key={symptomIdx} className="px-2 py-0.5 bg-pink-100 text-pink-700 rounded-full text-xs">
                              {symptom}
                            </span>
                          ))}
                        </div>
                      </div>
                      {hoveredPoint.notes && (
                        <div>
                          <span className="text-xs font-medium text-gray-500">Notes:</span>
                          <p className="text-xs text-gray-700 mt-1">{hoveredPoint.notes}</p>
                        </div>
                      )}
                      {/* Action Buttons */}
                      <div className="flex items-center justify-center gap-2 pt-2 border-t border-gray-200">
                        <button
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            hoveredPoint.hasJournal ? 'bg-purple-500 cursor-pointer' : 'bg-gray-300 cursor-not-allowed'
                          }`}
                          disabled={!hoveredPoint.hasJournal}
                          title={hoveredPoint.hasJournal ? 'View journal entry' : 'No journal entry for this day'}
                          onClick={() => {
                            if (hoveredPoint.hasJournal) {
                              navigate('/journal-entry-detail/1');
                            }
                          }}
                          style={{ pointerEvents: 'auto' }}
                        >
                          <i className="ri-book-open-line text-white text-sm"></i>
                        </button>
                        <button
                          className="w-8 h-8 rounded-full flex items-center justify-center bg-pink-500 cursor-pointer"
                          title="View symptom details"
                          onClick={() => {
                            const symptomId = `symptom_2025_1_${index + 1}`;
                            navigate(`/symptom-detail/${symptomId}`);
                          }}
                          style={{ pointerEvents: 'auto' }}
                        >
                          <i className="ri-capsule-line text-white text-sm"></i>
                        </button>
                        <button
                          className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-500 cursor-pointer"
                          title="Export report"
                          onClick={() => setShowExportModal(true)}
                          style={{ pointerEvents: 'auto' }}
                        >
                          <i className="ri-download-line text-white text-sm"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Section 3: Correlations */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">AI-Powered Correlations</h2>
              
              <div className="space-y-4">
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-lightbulb-line text-xl text-white"></i>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Sleep & Headaches</p>
                      <p className="text-sm text-gray-700">Your headaches occur 70% more often on days with poor sleep</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-calendar-line text-xl text-white"></i>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Stress & Pain</p>
                      <p className="text-sm text-gray-700">Pain levels tend to increase 2-3 days after stressful events</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-medicine-bottle-line text-xl text-white"></i>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Medication Consistency</p>
                      <p className="text-sm text-gray-700">Fatigue improves when you take medications consistently</p>
                    </div>
                  </div>
                </div>

                <div className="bg-pink-50 border-2 border-pink-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-emotion-line text-xl text-white"></i>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Symptom-Mood Correlation</p>
                      <p className="text-sm text-gray-700">On high pain days, you're 3x more likely to feel sad or anxious</p>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-line-chart-line text-xl text-white"></i>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">Medication Effectiveness</p>
                      <p className="text-sm text-gray-700">Your pain decreased by 40% after starting Medication X</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Symptom Patterns */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Symptom Patterns</h2>
              
              {/* Time-of-Day Analysis */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Time-of-Day Analysis</h3>
                <p className="text-sm text-gray-600 mb-3">You report more fatigue in the afternoons</p>
                
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { time: 'Morning', intensity: 30 },
                    { time: 'Afternoon', intensity: 80 },
                    { time: 'Evening', intensity: 60 },
                    { time: 'Night', intensity: 40 }
                  ].map(period => (
                    <div key={period.time} className="text-center">
                      <div className="h-24 bg-gray-100 rounded-lg mb-2 flex items-end justify-center p-2">
                        <div
                          className="w-full bg-pink-500 rounded-t"
                          style={{ height: `${period.intensity}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600">{period.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day-of-Week Patterns */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Day-of-Week Patterns</h3>
                <p className="text-sm text-gray-600 mb-3">Symptoms tend to worsen on Mondays</p>
                
                <div className="space-y-2">
                  {[
                    { day: 'Mon', score: 8 },
                    { day: 'Tue', score: 6 },
                    { day: 'Wed', score: 5 },
                    { day: 'Thu', score: 4 },
                    { day: 'Fri', score: 3 },
                    { day: 'Sat', score: 2 },
                    { day: 'Sun', score: 4 }
                  ].map(day => (
                    <div key={day.day} className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-900 w-12">{day.day}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-pink-500 h-3 rounded-full"
                          style={{ width: `${(day.score / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600 w-8">{day.score}/10</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trigger Analysis */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Trigger Analysis</h3>
                <p className="text-sm text-gray-600 mb-3">Days tagged 'Poor sleep' have 50% higher symptom severity</p>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-red-600 mb-1">7.5/10</p>
                    <p className="text-xs text-gray-600">With Poor Sleep</p>
                  </div>
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-green-600 mb-1">5.0/10</p>
                    <p className="text-xs text-gray-600">Without Poor Sleep</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Export Modal - USE CUSTOM UI */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Export Symptom Report</h2>
              <button onClick={() => setShowExportModal(false)} className="w-8 h-8 flex items-center justify-center">
                <i className="ri-close-line text-2xl text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
                <CustomSelect
                  value="30d"
                  onChange={() => {}}
                  options={[
                    { value: '7d', label: 'Last 7 days' },
                    { value: '30d', label: 'Last 30 days' },
                    { value: '90d', label: 'Last 90 days' },
                    { value: 'all', label: 'Custom range' }
                  ]}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Include</label>
                <div className="space-y-2">
                  {['Pain logs', 'Symptom checklist', 'Medication logs', 'Correlations/insights'].map(item => (
                    <CustomCheckbox
                      key={item}
                      label={item}
                      checked={true}
                      onChange={() => {}}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Format</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-4 py-3 bg-pink-500 text-white rounded-lg font-medium whitespace-nowrap">
                    PDF
                  </button>
                  <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium whitespace-nowrap">
                    CSV
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Purpose</label>
                <CustomSelect
                  value="doctor"
                  onChange={() => {}}
                  options={[
                    { value: 'doctor', label: 'For My Doctor' },
                    { value: 'records', label: 'For My Records' },
                    { value: 'insurance', label: 'For Insurance Claim' }
                  ]}
                />
              </div>

              <button
                onClick={() => {
                  setShowExportModal(false);
                  // Show custom success toast
                  setTimeout(() => {
                    const toast = document.createElement('div');
                    toast.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2';
                    toast.innerHTML = '<i class="ri-check-line text-xl"></i><span>Report exported successfully!</span>';
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 3000);
                  }, 300);
                }}
                className="w-full py-4 bg-pink-500 text-white text-base font-semibold rounded-xl hover:bg-pink-600 transition-colors whitespace-nowrap"
              >
                Export Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Symptom Date Detail Modal */}
      {showDateDetail && selectedDate && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowDateDetail(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full bg-gray-300"></div>
            </div>
            
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </h3>

            {(() => {
              const symptom = getSymptomForDate(selectedDate.getDate());
              if (!symptom) return null;

              return (
                <>
                  <div className="mb-4 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-base font-semibold text-gray-900">Lower Back</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">
                          {symptom.painLevel <= 2 ? '😐' : symptom.painLevel <= 4 ? '😣' : symptom.painLevel <= 6 ? '😖' : symptom.painLevel <= 8 ? '😫' : '😱'}
                        </span>
                        <span className="text-lg font-bold text-red-600">{symptom.painLevel}/10</span>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">Pain Area:</p>
                      <p className="text-sm text-gray-900">Lower Back</p>
                    </div>

                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">Intensity:</p>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-red-500 h-3 rounded-full transition-all"
                          style={{ width: `${(symptom.painLevel / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">Symptoms:</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Fatigue</span>
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Headache</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Medications:</p>
                      <p className="text-sm text-gray-600">Metformin 500mg, Lisinopril 10mg</p>
                    </div>
                  </div>

                  {/* Circular Buttons */}
                  <div className="flex gap-3 justify-center mt-4">
                    <button
                      onClick={() => {
                        if (symptom.hasJournal) {
                          setShowDateDetail(false);
                          navigate('/journal-entry-detail/1', { 
                            state: { 
                              date: selectedDate 
                            } 
                          });
                        }
                      }}
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                        symptom.hasJournal
                          ? 'bg-purple-500 text-white cursor-pointer hover:bg-purple-600'
                          : 'bg-gray-300 text-gray-400 cursor-not-allowed'
                      }`}
                      disabled={!symptom.hasJournal}
                      title={symptom.hasJournal ? 'View journal entry' : 'No journal entry on this day'}
                    >
                      <i className="ri-book-open-line text-xl"></i>
                    </button>

                    <button
                      onClick={() => {
                        setShowDateDetail(false);
                        const symptomId = `symptom_${selectedDate.getFullYear()}_${selectedDate.getMonth() + 1}_${selectedDate.getDate()}`;
                        navigate(`/symptom-detail/${symptomId}`, { 
                          state: { 
                            date: selectedDate,
                            fromCalendar: true 
                          } 
                        });
                      }}
                      className="w-14 h-14 rounded-full flex items-center justify-center bg-pink-500 text-white cursor-pointer hover:bg-pink-600"
                      title="View symptom details"
                    >
                      <i className="ri-capsule-line text-xl"></i>
                    </button>

                    <button
                      onClick={() => {
                        setShowDateDetail(false);
                        setShowExportModal(true);
                      }}
                      className="w-14 h-14 rounded-full flex items-center justify-center bg-blue-500 text-white cursor-pointer hover:bg-blue-600"
                      title="Export report"
                    >
                      <i className="ri-download-line text-xl"></i>
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </>
      )}

      <BottomNavigation />
    </div>
  );
}