import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';

interface SymptomEntry {
  id: string;
  category: string;
  name: string;
  severity: number;
  duration: string;
  location?: string;
  triggers: string[];
  reliefMethods: string[];
  notes: string;
  timestamp: Date;
  photos: string[];
  medicationTrigger?: string;
  foodTrigger?: string;
  activityTrigger?: string;
  medicationRelief?: string;
  foodRelief?: string;
  activityRelief?: string;
}

interface PainRegion {
  id: string;
  name: string;
  intensity: number;
  qualities: string[];
}

const SymptomTrackerPage = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState(5);
  const [duration, setDuration] = useState('');
  const [bodyLocation, setBodyLocation] = useState<string | null>(null);
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>([]);
  const [selectedReliefMethods, setSelectedReliefMethods] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [showBodyMap, setShowBodyMap] = useState(false);
  const [showCustomSymptomInput, setShowCustomSymptomInput] = useState(false);
  const [customSymptom, setCustomSymptom] = useState('');
  const [medicationTrigger, setMedicationTrigger] = useState('');
  const [foodTrigger, setFoodTrigger] = useState('');
  const [activityTrigger, setActivityTrigger] = useState('');
  const [medicationRelief, setMedicationRelief] = useState('');
  const [foodRelief, setFoodRelief] = useState('');
  const [activityRelief, setActivityRelief] = useState('');
  const [bodyView, setBodyView] = useState<'front' | 'back'>('front');
  const [painRegions, setPainRegions] = useState<PainRegion[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const categories = [
    { id: 'pain', name: 'Pain', icon: '⚡', color: '#EF4444' },
    { id: 'fatigue', name: 'Fatigue', icon: '😴', color: '#F59E0B' },
    { id: 'nausea', name: 'Nausea', icon: '🤢', color: '#10B981' },
    { id: 'mood', name: 'Mood', icon: '😔', color: '#8B5CF6' },
    { id: 'sleep', name: 'Sleep', icon: '🌙', color: '#3B82F6' },
    { id: 'mobility', name: 'Mobility', icon: '🚶', color: '#EC4899' },
    { id: 'digestive', name: 'Digestive', icon: '🍽️', color: '#14B8A6' },
    { id: 'respiratory', name: 'Respiratory', icon: '🫁', color: '#6366F1' },
  ];

  const symptomsByCategory: { [key: string]: string[] } = {
    pain: ['Headache', 'Back Pain', 'Joint Pain', 'Muscle Ache', 'Chest Pain', 'Abdominal Pain'],
    fatigue: ['Exhaustion', 'Weakness', 'Low Energy', 'Difficulty Concentrating', 'Brain Fog'],
    nausea: ['Nausea', 'Vomiting', 'Dizziness', 'Loss of Appetite', 'Stomach Upset'],
    mood: ['Anxiety', 'Depression', 'Irritability', 'Mood Swings', 'Stress'],
    sleep: ['Insomnia', 'Restless Sleep', 'Nightmares', 'Sleep Apnea', 'Excessive Sleepiness'],
    mobility: ['Stiffness', 'Limited Range', 'Balance Issues', 'Coordination Problems', 'Tremors'],
    digestive: ['Bloating', 'Constipation', 'Diarrhea', 'Heartburn', 'Gas'],
    respiratory: ['Shortness of Breath', 'Coughing', 'Wheezing', 'Chest Tightness', 'Congestion'],
  };

  const triggers = [
    { id: 'food', label: 'Food/Diet', icon: '🍕' },
    { id: 'caffeine', label: 'Caffeine', icon: '☕' },
    { id: 'alcohol', label: 'Alcohol', icon: '🍺' },
    { id: 'stress', label: 'Stress', icon: '😰' },
    { id: 'weather', label: 'Weather', icon: '🌡️' },
    { id: 'activity', label: 'Physical Activity', icon: '💪' },
    { id: 'sleep', label: 'Poor Sleep', icon: '💤' },
    { id: 'medication', label: 'Medication', icon: '💊' },
  ];

  const reliefMethods = [
    { id: 'rest', label: 'Rest', icon: '🛌' },
    { id: 'medication', label: 'Medication', icon: '💊' },
    { id: 'heat', label: 'Heat Therapy', icon: '🔥' },
    { id: 'cold', label: 'Cold Therapy', icon: '❄️' },
    { id: 'exercise', label: 'Light Exercise', icon: '🧘' },
    { id: 'breathing', label: 'Breathing Exercises', icon: '🫁' },
    { id: 'distraction', label: 'Distraction', icon: '🎮' },
    { id: 'none', label: 'Nothing Helped', icon: '❌' },
  ];

  const bodyRegions = {
    front: [
      { id: 'head', name: 'Head', x: 50, y: 10 },
      { id: 'neck', name: 'Neck', x: 50, y: 20 },
      { id: 'left-shoulder', name: 'Left Shoulder', x: 35, y: 28 },
      { id: 'right-shoulder', name: 'Right Shoulder', x: 65, y: 28 },
      { id: 'chest', name: 'Chest', x: 50, y: 38 },
      { id: 'left-arm', name: 'Left Arm', x: 25, y: 45 },
      { id: 'right-arm', name: 'Right Arm', x: 75, y: 45 },
      { id: 'abdomen', name: 'Abdomen', x: 50, y: 52 },
      { id: 'left-hand', name: 'Left Hand', x: 15, y: 60 },
      { id: 'right-hand', name: 'Right Hand', x: 85, y: 60 },
      { id: 'left-hip', name: 'Left Hip', x: 42, y: 62 },
      { id: 'right-hip', name: 'Right Hip', x: 58, y: 62 },
      { id: 'left-leg', name: 'Left Leg', x: 42, y: 78 },
      { id: 'right-leg', name: 'Right Leg', x: 58, y: 78 },
      { id: 'left-foot', name: 'Left Foot', x: 42, y: 95 },
      { id: 'right-foot', name: 'Right Foot', x: 58, y: 95 },
    ],
    back: [
      { id: 'head-back', name: 'Head (Back)', x: 50, y: 10 },
      { id: 'neck-back', name: 'Neck (Back)', x: 50, y: 20 },
      { id: 'upper-back', name: 'Upper Back', x: 50, y: 35 },
      { id: 'lower-back', name: 'Lower Back', x: 50, y: 55 },
      { id: 'left-shoulder-back', name: 'Left Shoulder', x: 35, y: 28 },
      { id: 'right-shoulder-back', name: 'Right Shoulder', x: 65, y: 28 },
      { id: 'left-arm-back', name: 'Left Arm', x: 25, y: 45 },
      { id: 'right-arm-back', name: 'Right Arm', x: 75, y: 45 },
      { id: 'left-hand-back', name: 'Left Hand', x: 15, y: 60 },
      { id: 'right-hand-back', name: 'Right Hand', x: 85, y: 60 },
      { id: 'left-hip-back', name: 'Left Hip', x: 42, y: 62 },
      { id: 'right-hip-back', name: 'Right Hip', x: 58, y: 62 },
      { id: 'left-leg-back', name: 'Left Leg', x: 42, y: 78 },
      { id: 'right-leg-back', name: 'Right Leg', x: 58, y: 78 },
      { id: 'left-foot-back', name: 'Left Foot', x: 42, y: 95 },
      { id: 'right-foot-back', name: 'Right Foot', x: 58, y: 95 },
    ],
  };

  const painQualities = ['Sharp', 'Dull', 'Throbbing', 'Burning', 'Tingling', 'Stabbing', 'Aching', 'Shooting'];

  const handleRegionClick = (regionId: string, regionName: string) => {
    const existing = painRegions.find(r => r.id === regionId);
    if (existing) {
      setPainRegions(painRegions.filter(r => r.id !== regionId));
      if (selectedRegion === regionId) setSelectedRegion(null);
    } else {
      setPainRegions([...painRegions, { id: regionId, name: regionName, intensity: 5, qualities: [] }]);
      setSelectedRegion(regionId);
    }
  };

  const updatePainIntensity = (regionId: string, intensity: number) => {
    setPainRegions(painRegions.map(r => r.id === regionId ? { ...r, intensity } : r));
  };

  const togglePainQuality = (regionId: string, quality: string) => {
    setPainRegions(painRegions.map(r => {
      if (r.id === regionId) {
        const qualities = r.qualities.includes(quality)
          ? r.qualities.filter(q => q !== quality)
          : [...r.qualities, quality];
        return { ...r, qualities };
      }
      return r;
    }));
  };

  const getPainEmoji = (intensity: number) => {
    if (intensity <= 2) return '😐';
    if (intensity <= 4) return '😣';
    if (intensity <= 6) return '😖';
    if (intensity <= 8) return '😫';
    return '😱';
  };

  const getPainLabel = (intensity: number) => {
    if (intensity <= 2) return 'Mild discomfort';
    if (intensity <= 4) return 'Noticeable pain';
    if (intensity <= 6) return 'Moderate pain';
    if (intensity <= 8) return 'Severe pain';
    return 'Worst pain imaginable';
  };

  const getSeverityLabel = (value: number) => {
    if (value <= 3) return 'Mild';
    if (value <= 6) return 'Moderate';
    return 'Severe';
  };

  const getSeverityColor = (value: number) => {
    if (value <= 3) return '#10B981';
    if (value <= 6) return '#F59E0B';
    return '#EF4444';
  };

  const handleSave = () => {
    // Validate required fields
    if (!selectedCategory || selectedSymptoms.length === 0) {
      alert('Please select a category and at least one symptom');
      return;
    }

    // Save symptom entry
    const entry: SymptomEntry = {
      id: Date.now().toString(),
      category: selectedCategory || '',
      name: selectedSymptoms.join(', '),
      severity,
      duration,
      location: bodyLocation,
      triggers: selectedTriggers,
      reliefMethods: selectedReliefMethods,
      notes,
      timestamp: new Date(),
      photos: [],
      medicationTrigger,
      foodTrigger,
      activityTrigger,
      medicationRelief,
      foodRelief,
      activityRelief,
    };
    
    console.log('Symptom entry saved:', entry);
    navigate('/mytracker');
  };

  const handleAddCustomSymptom = () => {
    if (customSymptom.trim()) {
      setSelectedSymptoms([...selectedSymptoms, customSymptom.trim()]);
      setCustomSymptom('');
      setShowCustomSymptomInput(false);
    }
  };

  const currentRegions = bodyRegions[bodyView];
  const selectedPainRegion = painRegions.find(r => r.id === selectedRegion);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20">
      <TopHeader />

      <div className="pt-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <button
              onClick={() => navigate('/mytracker')}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-3 cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
              Back to MyTracker
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Symptoms</h1>
            <p className="text-sm text-gray-600">Log your symptoms to identify patterns and share with your healthcare provider</p>
          </div>

          {/* Progress Steps - ALIGNED AND LIGHT BLUE */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      activeStep >= step
                        ? 'bg-blue-400 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step}
                  </div>
                  {step < 4 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                        activeStep > step ? 'bg-blue-400' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 px-1">
              <span className="text-center" style={{ width: '25%' }}>Category</span>
              <span className="text-center" style={{ width: '25%' }}>Details</span>
              <span className="text-center" style={{ width: '25%' }}>Context</span>
              <span className="text-center" style={{ width: '25%' }}>Review</span>
            </div>
          </div>

          {/* Step 1: Select Category */}
          {activeStep === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">What type of symptom?</h2>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setActiveStep(2);
                    }}
                    className="p-6 rounded-2xl border-2 transition-all hover:scale-105 active:scale-95"
                    style={{
                      backgroundColor: selectedCategory === category.id ? `${category.color}15` : 'white',
                      borderColor: selectedCategory === category.id ? category.color : '#E5E7EB',
                    }}
                  >
                    <span className="text-4xl mb-3 block">{category.icon}</span>
                    <p className="text-base font-semibold text-gray-900">{category.name}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Symptoms & Severity */}
          {activeStep === 2 && selectedCategory && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Select symptoms</h2>
                <div className="space-y-2">
                  {symptomsByCategory[selectedCategory].map((symptom) => (
                    <label
                      key={symptom}
                      className="flex items-center gap-3 p-4 bg-white rounded-xl border-2 border-gray-200 cursor-pointer hover:border-pink-300 transition-all"
                    >
                      <input
                        type="checkbox"
                        checked={selectedSymptoms.includes(symptom)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedSymptoms([...selectedSymptoms, symptom]);
                          } else {
                            setSelectedSymptoms(selectedSymptoms.filter((s) => s !== symptom));
                          }
                        }}
                        className="w-5 h-5 text-pink-500 rounded focus:ring-pink-500"
                      />
                      <span className="text-sm font-medium text-gray-900">{symptom}</span>
                    </label>
                  ))}
                </div>

                {!showCustomSymptomInput ? (
                  <button 
                    onClick={() => setShowCustomSymptomInput(true)}
                    className="w-full mt-3 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm font-medium text-gray-600 hover:border-pink-300 hover:text-pink-500 cursor-pointer whitespace-nowrap"
                  >
                    + Add Custom Symptom
                  </button>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <input
                      type="text"
                      value={customSymptom}
                      onChange={(e) => setCustomSymptom(e.target.value)}
                      placeholder="Enter custom symptom..."
                      className="flex-1 px-4 py-3 border-2 border-pink-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      autoFocus
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleAddCustomSymptom();
                        }
                      }}
                    />
                    <button
                      onClick={handleAddCustomSymptom}
                      className="px-6 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowCustomSymptomInput(false);
                        setCustomSymptom('');
                      }}
                      className="px-4 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer"
                    >
                      <i className="ri-close-line"></i>
                    </button>
                  </div>
                )}
              </div>

              {selectedSymptoms.length > 0 && (
                <>
                  {/* Severity Rating */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">How severe is it?</h3>
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Severity Level</span>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-lg font-bold"
                            style={{ color: getSeverityColor(severity) }}
                          >
                            {severity}/10
                          </span>
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                              backgroundColor: `${getSeverityColor(severity)}20`,
                              color: getSeverityColor(severity),
                            }}
                          >
                            {getSeverityLabel(severity)}
                          </span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={severity}
                        onChange={(e) => setSeverity(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        style={{
                          accentColor: getSeverityColor(severity),
                        }}
                      />
                      <div className="flex justify-between mt-2">
                        <span className="text-xs text-gray-500">Mild</span>
                        <span className="text-xs text-gray-500">Moderate</span>
                        <span className="text-xs text-gray-500">Severe</span>
                      </div>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">How long has it lasted?</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {['< 1 hour', '1-3 hours', '3-6 hours', '6-12 hours', '12-24 hours', '> 24 hours'].map((dur) => (
                        <button
                          key={dur}
                          onClick={() => setDuration(dur)}
                          className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                            duration === dur
                              ? 'bg-pink-500 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {dur}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Body Location - COMPLETE BODY MAP */}
                  {selectedCategory === 'pain' && (
                    <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Where is the pain?</h3>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setBodyView('front')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                              bodyView === 'front' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            Front
                          </button>
                          <button
                            onClick={() => setBodyView('back')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                              bodyView === 'back' ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            Back
                          </button>
                        </div>
                      </div>

                      {/* Interactive Body */}
                      <div className="relative w-full h-96 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl border-2 border-pink-200">
                        {currentRegions.map(region => {
                          const isSelected = painRegions.some(r => r.id === region.id);
                          const painRegion = painRegions.find(r => r.id === region.id);
                          const intensity = painRegion?.intensity || 0;
                          const opacity = intensity / 10;
                          
                          return (
                            <button
                              key={region.id}
                              onClick={() => handleRegionClick(region.id, region.name)}
                              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                              style={{
                                left: `${region.x}%`,
                                top: `${region.y}%`,
                              }}
                            >
                              <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all text-xs font-medium ${
                                  isSelected
                                    ? 'text-white shadow-lg scale-110'
                                    : 'bg-white text-gray-700 hover:bg-pink-100 border-2 border-gray-300'
                                }`}
                                style={isSelected ? { backgroundColor: `rgba(239, 68, 68, ${0.3 + opacity * 0.7})` } : {}}
                              >
                                {region.name.split(' ')[0]}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-sm text-gray-500 mt-4 text-center">Tap body regions to indicate pain location</p>

                      {/* Pain Details for Selected Region */}
                      {selectedPainRegion && (
                        <div className="mt-6 bg-pink-50 border-2 border-pink-200 rounded-xl p-6 space-y-6">
                          <div className="flex items-center justify-between">
                            <h3 className="text-base font-semibold text-gray-900">{selectedPainRegion.name}</h3>
                            <button
                              onClick={() => {
                                setPainRegions(painRegions.filter(r => r.id !== selectedRegion));
                                setSelectedRegion(null);
                              }}
                              className="text-red-500 hover:text-red-600 cursor-pointer"
                            >
                              <i className="ri-delete-bin-line text-xl"></i>
                            </button>
                          </div>

                          {/* Pain Intensity Slider */}
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <label className="text-sm font-medium text-gray-700">Pain Intensity</label>
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">{getPainEmoji(selectedPainRegion.intensity)}</span>
                                <span className="text-lg font-bold text-pink-500">{selectedPainRegion.intensity}/10</span>
                              </div>
                            </div>
                            <input
                              type="range"
                              min="1"
                              max="10"
                              value={selectedPainRegion.intensity}
                              onChange={(e) => updatePainIntensity(selectedRegion!, parseInt(e.target.value))}
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
                            />
                            <p className="text-sm text-gray-600 mt-2 text-center">{getPainLabel(selectedPainRegion.intensity)}</p>
                          </div>

                          {/* Pain Quality */}
                          <div>
                            <label className="text-sm font-medium text-gray-700 mb-3 block">Pain Quality (Select all that apply)</label>
                            <div className="flex flex-wrap gap-2">
                              {painQualities.map(quality => (
                                <button
                                  key={quality}
                                  onClick={() => togglePainQuality(selectedRegion!, quality)}
                                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer ${
                                    selectedPainRegion.qualities.includes(quality)
                                      ? 'bg-pink-500 text-white'
                                      : 'bg-white text-gray-700 border border-gray-300 hover:border-pink-300'
                                  }`}
                                >
                                  {quality}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => setActiveStep(1)}
                      className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer whitespace-nowrap"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setActiveStep(3)}
                      className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap"
                    >
                      Continue
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 3: Triggers & Relief */}
          {activeStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">What might have triggered it?</h2>
                <div className="grid grid-cols-2 gap-3">
                  {triggers.map((trigger) => (
                    <button
                      key={trigger.id}
                      onClick={() => {
                        if (selectedTriggers.includes(trigger.id)) {
                          setSelectedTriggers(selectedTriggers.filter((t) => t !== trigger.id));
                        } else {
                          setSelectedTriggers([...selectedTriggers, trigger.id]);
                        }
                      }}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedTriggers.includes(trigger.id)
                          ? 'bg-pink-50 border-pink-500'
                          : 'bg-white border-gray-200 hover:border-pink-300'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{trigger.icon}</span>
                      <p className="text-sm font-medium text-gray-900">{trigger.label}</p>
                    </button>
                  ))}
                </div>

                {/* INPUT FIELDS FOR SPECIFIC TRIGGERS */}
                {selectedTriggers.includes('medication') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which medication?</label>
                    <input
                      type="text"
                      value={medicationTrigger}
                      onChange={(e) => setMedicationTrigger(e.target.value)}
                      placeholder="e.g., Metformin, Lisinopril..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}

                {selectedTriggers.includes('food') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which food/diet?</label>
                    <input
                      type="text"
                      value={foodTrigger}
                      onChange={(e) => setFoodTrigger(e.target.value)}
                      placeholder="e.g., Dairy, Spicy food, Caffeine..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}

                {selectedTriggers.includes('activity') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which physical activity?</label>
                    <input
                      type="text"
                      value={activityTrigger}
                      onChange={(e) => setActivityTrigger(e.target.value)}
                      placeholder="e.g., Running, Lifting, Walking..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">What helped or didn't help?</h2>
                <div className="grid grid-cols-2 gap-3">
                  {reliefMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => {
                        if (selectedReliefMethods.includes(method.id)) {
                          setSelectedReliefMethods(selectedReliefMethods.filter((m) => m !== method.id));
                        } else {
                          setSelectedReliefMethods([...selectedReliefMethods, method.id]);
                        }
                      }}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedReliefMethods.includes(method.id)
                          ? 'bg-green-50 border-green-500'
                          : 'bg-white border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{method.icon}</span>
                      <p className="text-sm font-medium text-gray-900">{method.label}</p>
                    </button>
                  ))}
                </div>

                {/* INPUT FIELDS FOR SPECIFIC RELIEF METHODS */}
                {selectedReliefMethods.includes('medication') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which medication helped?</label>
                    <input
                      type="text"
                      value={medicationRelief}
                      onChange={(e) => setMedicationRelief(e.target.value)}
                      placeholder="e.g., Ibuprofen, Acetaminophen..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}

                {selectedReliefMethods.includes('food') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which food/diet helped?</label>
                    <input
                      type="text"
                      value={foodRelief}
                      onChange={(e) => setFoodRelief(e.target.value)}
                      placeholder="e.g., Ginger tea, Light meals..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}

                {selectedReliefMethods.includes('exercise') && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Which physical activity helped?</label>
                    <input
                      type="text"
                      value={activityRelief}
                      onChange={(e) => setActivityRelief(e.target.value)}
                      placeholder="e.g., Stretching, Yoga, Walking..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Additional Notes</h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional details about your symptom..."
                  maxLength={500}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  rows={4}
                />
                <p className="text-xs text-gray-500 mt-2 text-right">{notes.length}/500</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveStep(2)}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer whitespace-nowrap"
                >
                  Back
                </button>
                <button
                  onClick={() => setActiveStep(4)}
                  className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap"
                >
                  Review
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review & Save */}
          {activeStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Review Your Entry</h2>

              <div className="bg-white rounded-2xl p-6 border-2 border-gray-200 space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Category</p>
                  <p className="text-base font-semibold text-gray-900">
                    {categories.find((c) => c.id === selectedCategory)?.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Symptoms</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSymptoms.map((symptom) => (
                      <span
                        key={symptom}
                        className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-medium"
                      >
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Severity</p>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-lg font-bold"
                      style={{ color: getSeverityColor(severity) }}
                    >
                      {severity}/10
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: `${getSeverityColor(severity)}20`,
                        color: getSeverityColor(severity),
                      }}
                    >
                      {getSeverityLabel(severity)}
                    </span>
                  </div>
                </div>

                {duration && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Duration</p>
                    <p className="text-base text-gray-900">{duration}</p>
                  </div>
                )}

                {bodyLocation && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Location</p>
                    <p className="text-base text-gray-900">{bodyLocation}</p>
                  </div>
                )}

                {selectedTriggers.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Triggers</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedTriggers.map((triggerId) => {
                        const trigger = triggers.find((t) => t.id === triggerId);
                        return (
                          <span
                            key={triggerId}
                            className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                          >
                            {trigger?.icon} {trigger?.label}
                          </span>
                        );
                      })}
                    </div>
                    {medicationTrigger && (
                      <p className="text-sm text-gray-700 mt-2">Medication: {medicationTrigger}</p>
                    )}
                    {foodTrigger && (
                      <p className="text-sm text-gray-700 mt-2">Food/Diet: {foodTrigger}</p>
                    )}
                    {activityTrigger && (
                      <p className="text-sm text-gray-700 mt-2">Physical Activity: {activityTrigger}</p>
                    )}
                  </div>
                )}

                {selectedReliefMethods.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Relief Methods</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedReliefMethods.map((methodId) => {
                        const method = reliefMethods.find((m) => m.id === methodId);
                        return (
                          <span
                            key={methodId}
                            className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                          >
                            {method?.icon} {method?.label}
                          </span>
                        );
                      })}
                    </div>
                    {medicationRelief && (
                      <p className="text-sm text-gray-700 mt-2">Medication: {medicationRelief}</p>
                    )}
                    {foodRelief && (
                      <p className="text-sm text-gray-700 mt-2">Food/Diet: {foodRelief}</p>
                    )}
                    {activityRelief && (
                      <p className="text-sm text-gray-700 mt-2">Physical Activity: {activityRelief}</p>
                    )}
                  </div>
                )}

                {notes && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Notes</p>
                    <p className="text-sm text-gray-700">{notes}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveStep(3)}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 cursor-pointer whitespace-nowrap"
                >
                  Back
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 bg-pink-500 text-white rounded-xl font-semibold hover:bg-pink-600 cursor-pointer whitespace-nowrap"
                >
                  Save Symptom
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default SymptomTrackerPage;
