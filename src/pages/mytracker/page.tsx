import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import InsightCard from '../../components/feature/InsightCard';
import { insightsMockData } from '../../mocks/insights';
import SuccessMessage from '../../components/base/SuccessMessage';
import ExportReportModal from './components/ExportReportModal';
import ShareWithDoctorModal from './components/ShareWithDoctorModal';

const MyTrackerPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'mood' | 'journal' | 'symptoms'>('overview');
  const [selectedPeriod, setSelectedPeriod] = useState<'7D' | '30D' | '90D' | '1Y'>('7D');
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; data: any } | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ x: number; y: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<Date>(new Date());
  const [showDateDetail, setShowDateDetail] = useState(false);
  const [showStreakHistory, setShowStreakHistory] = useState(false);
  const [selectedDataPoint, setSelectedDataPoint] = useState<any>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [symptomHoveredPoint, setSymptomHoveredPoint] = useState<any>(null);
  const [selectedSymptomDate, setSelectedSymptomDate] = useState<Date | null>(null);
  const [showSymptomDateDetail, setShowSymptomDateDetail] = useState(false);
  const [noDataToast, setNoDataToast] = useState<string | null>(null);

  // CUSTOM CONTEXT TAGS - EXACT LIST
  const CONTEXT_TAGS = [
    '🏥 Health symptoms',
    '💊 Medication side effects',
    '👨‍⚕️ Doctor appointment',
    '👪 Family/relationships',
    '💼 Work/finances',
    '🏠 Home life',
    '🌙 Sleep quality',
    '🍽️ Eating/appetite',
    '⚡ Energy levels',
    '🧘 Self-care activities'
  ];

  const moodColors: { [key: string]: string } = {
    'Happy': '#FFD700',
    'Grateful': '#10B981',
    'Hopeful': '#F59E0B',
    'Neutral': '#D4C5A9',
    'Worried': '#E6C35C',
    'Anxious': '#9333EA',
    'Sad': '#3B82F6',
    'Frustrated': '#FF6347',
    'Angry': '#DC2626',
    'Overwhelmed': '#4B5563'
  };

  // Define positive and negative moods for proper trending
  const positiveMoods = ['Happy', 'Grateful', 'Hopeful'];
  const negativeMoods = ['Sad', 'Anxious', 'Overwhelmed', 'Frustrated', 'Angry', 'Worried'];

  // Generate mood timeline data based on selected period
  const moodTimelineData = useMemo(() => {
    const today = new Date();
    const data = [];
    
    let days = 7;
    if (selectedPeriod === '30D') days = 30;
    else if (selectedPeriod === '90D') days = 90;
    else if (selectedPeriod === '1Y') days = 365;
    
    const moods = [
      { emoji: '😊', mood: 'Happy', color: '#FFD700' },
      { emoji: '🙏', mood: 'Grateful', color: '#10B981' },
      { emoji: '🌱', mood: 'Hopeful', color: '#F59E0B' },
      { emoji: '😐', mood: 'Neutral', color: '#D4C5A9' },
      { emoji: '😟', mood: 'Worried', color: '#E6C35C' },
      { emoji: '😰', mood: 'Anxious', color: '#9333EA' },
      { emoji: '😢', mood: 'Sad', color: '#3B82F6' },
      { emoji: '😤', mood: 'Frustrated', color: '#FF6347' },
      { emoji: '😡', mood: 'Angry', color: '#DC2626' },
      { emoji: '😓', mood: 'Overwhelmed', color: '#4B5563' }
    ];
    
    const notes = [
      'Great day with family',
      'Productive work day',
      'Regular day',
      'Good appointment results',
      'Feeling blessed',
      'Quality time with loved ones',
      'Worried about upcoming week',
      'Treatment went well',
      'Feeling tired but hopeful',
      'Grateful for support'
    ];
    
    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - (days - 1 - i));
      
      const seed = date.getTime();
      const random = Math.sin(seed) * 10000;
      const randomValue = random - Math.floor(random);
      
      const moodIndex = Math.floor(randomValue * 10) % moods.length;
      const mood = moods[moodIndex];
      const score = Math.floor(randomValue * 10) + 1;
      const noteIndex = Math.floor((Math.sin(seed * 2) * 10000 % 1) * notes.length);
      const intensity = Math.floor((Math.sin(seed * 4) * 10000 % 1) * 5) + 1;
      
      // Generate context tags using EXACT custom tags
      const tagIndices = [
        Math.floor((Math.sin(seed * 5) * 10000 % 1) * CONTEXT_TAGS.length),
        Math.floor((Math.sin(seed * 6) * 10000 % 1) * CONTEXT_TAGS.length)
      ];
      const contextTags = [...new Set(tagIndices.map(idx => CONTEXT_TAGS[idx]))];
      
      data.push({
        date: date,
        score: score,
        emoji: mood.emoji,
        mood: mood.mood,
        color: mood.color,
        note: notes[noteIndex],
        contextTags: contextTags,
        intensity: intensity,
        timestamp: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
      });
    }
    
    return data;
  }, [selectedPeriod]);

  const moodData = [
    { date: 'Mon 16', score: 8, mood: 'Happy', emoji: '😊', note: 'Great day with family' },
    { date: 'Tue 17', score: 7, mood: 'Hopeful', emoji: '🌱', note: 'Productive work day' },
    { date: 'Wed 18', score: 5, mood: 'Neutral', emoji: '😐', note: 'Regular day' },
    { date: 'Thu 19', score: 6, mood: 'Hopeful', emoji: '🌱', note: 'Good appointment results' },
    { date: 'Fri 20', score: 9, mood: 'Happy', emoji: '😊', note: 'Feeling blessed' },
    { date: 'Sat 21', score: 8, mood: 'Grateful', emoji: '🙏', note: 'Quality time with loved ones' },
    { date: 'Sun 22', score: 4, mood: 'Anxious', emoji: '😰', note: 'Worried about upcoming week' }
  ];

  const topInsights = insightsMockData.slice(0, 5);

  const correlations = [
    { icon: '🏥', name: 'Health symptoms', impact: 'negative', percentage: '45% lower mood', description: 'Your mood is 45% lower on days you tag health symptoms' },
    { icon: '🧘', name: 'Self-care activities', impact: 'positive', percentage: '50% mood improvement', description: 'Your mood improves 50% when you practice self-care' },
    { icon: '🌙', name: 'Sleep quality', impact: 'positive', percentage: '40% mood improvement', description: 'Better sleep correlates with 40% mood improvement' },
    { icon: '💼', name: 'Work/finances', impact: 'negative', percentage: '35% of frustrated moods', description: 'Work stress linked to 35% of frustrated moods' },
    { icon: '👨‍👩‍👧', name: 'Family time', impact: 'positive', percentage: '60% mood boost', description: 'Spending time with family significantly improves your mood' }
  ];

  const wordCloudData = [
    { word: 'grateful', size: 32, sentiment: 'positive', count: 45 },
    { word: 'tired', size: 28, sentiment: 'negative', count: 38 },
    { word: 'hopeful', size: 26, sentiment: 'positive', count: 35 },
    { word: 'anxious', size: 24, sentiment: 'negative', count: 30 },
    { word: 'blessed', size: 22, sentiment: 'positive', count: 28 },
    { word: 'pain', size: 20, sentiment: 'negative', count: 25 },
    { word: 'family', size: 18, sentiment: 'positive', count: 22 },
    { word: 'treatment', size: 16, sentiment: 'neutral', count: 20 },
    { word: 'support', size: 18, sentiment: 'positive', count: 22 },
    { word: 'worried', size: 16, sentiment: 'negative', count: 18 }
  ];

  const themes = [
    { name: 'Treatment concerns', count: 18, color: '#3B82F6' },
    { name: 'Family support', count: 12, color: '#9333EA' },
    { name: 'Progress celebrations', count: 8, color: '#22C55E' },
    { name: 'Side effects', count: 15, color: '#F59E0B' },
    { name: 'Mental health', count: 10, color: '#EC4899' }
  ];

  const journalFrequency = [
    { day: 'Mon', count: 3 },
    { day: 'Tue', count: 2 },
    { day: 'Wed', count: 4 },
    { day: 'Thu', count: 3 },
    { day: 'Fri', count: 2 },
    { day: 'Sat', count: 5 },
    { day: 'Sun', count: 7 }
  ];

  const maxJournalCount = Math.max(...journalFrequency.map(d => d.count));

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

  // MOOD CALENDAR DATA - STATIC POSITIONS WITH FULL MOOD DATA
  const moodCalendarData = useMemo(() => {
    const data: { [key: string]: any } = {};
    const today = new Date();
    
    const moods = [
      { emoji: '😊', color: '#FFD700', name: 'Happy' },
      { emoji: '😰', color: '#9333EA', name: 'Anxious' },
      { emoji: '🙏', color: '#10B981', name: 'Grateful' },
      { emoji: '😐', color: '#D4C5A9', name: 'Neutral' },
      { emoji: '🌱', color: '#F59E0B', name: 'Hopeful' },
      { emoji: '😢', color: '#3B82F6', name: 'Sad' },
      { emoji: '😓', color: '#4B5563', name: 'Overwhelmed' },
      { emoji: '😤', color: '#FF6347', name: 'Frustrated' },
      { emoji: '😡', color: '#DC2626', name: 'Angry' },
      { emoji: '😟', color: '#E6C35C', name: 'Worried' }
    ];
    
    const notes = [
      'Great day with family',
      'Productive work day',
      'Regular day',
      'Good appointment results',
      'Feeling blessed',
      'Quality time with loved ones',
      'Worried about upcoming week',
      'Treatment went well',
      'Feeling tired but hopeful',
      'Grateful for support'
    ];
    
    for (let day = 1; day <= 31; day++) {
      const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
      if (currentDate > today) continue;
      
      const seed = day + selectedMonth.getMonth() * 100 + selectedMonth.getFullYear() * 10000;
      const random = Math.sin(seed) * 10000;
      const randomValue = random - Math.floor(random);
      
      if (randomValue > 0.7) continue;
      
      const moodIndex = Math.floor(randomValue * 10) % moods.length;
      const mood = moods[moodIndex];
      const intensity = Math.floor((Math.sin(seed * 4) * 10000 % 1) * 5) + 1;
      const noteIndex = Math.floor((Math.sin(seed * 2) * 10000 % 1) * notes.length);
      
      const hasJournal = (Math.sin(seed * 2) * 10000 % 1) > 0.4;
      const hasSymptom = (Math.sin(seed * 3) * 10000 % 1) > 0.4;
      
      // Generate context tags
      const tagIndices = [
        Math.floor((Math.sin(seed * 5) * 10000 % 1) * CONTEXT_TAGS.length),
        Math.floor((Math.sin(seed * 6) * 10000 % 1) * CONTEXT_TAGS.length)
      ];
      const contextTags = [...new Set(tagIndices.map(idx => CONTEXT_TAGS[idx]))];
      
      // Generate journal data
      const journalTitles = [
        'Feeling Grateful Today',
        'Reflecting on My Journey',
        'A Day of Hope',
        'Managing My Anxiety',
        'Celebrating Small Wins'
      ];
      const journalTitle = journalTitles[Math.floor((Math.sin(seed * 7) * 10000 % 1) * journalTitles.length)];
      const journalContent = `${notes[noteIndex]}. This has been an important day in my recovery journey. I'm learning to appreciate the small moments and stay present.`;
      
      const dateKey = `${selectedMonth.getFullYear()}-${selectedMonth.getMonth()}-${day}`;
      data[dateKey] = { 
        ...mood, 
        hasJournal, 
        hasSymptom,
        intensity,
        note: notes[noteIndex],
        contextTags,
        timestamp: `${Math.floor(Math.random() * 12) + 1}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        journalTitle,
        journalContent,
        journalEmoji: mood.emoji
      };
    }
    
    return data;
  }, [selectedMonth]);

  const getMoodForDate = (day: number) => {
    const dateKey = `${selectedMonth.getFullYear()}-${selectedMonth.getMonth()}-${day}`;
    return moodCalendarData[dateKey] || null;
  };

  const getWordColor = (sentiment: string) => {
    if (sentiment === 'positive') return '#22C55E';
    if (sentiment === 'negative') return '#EF4444';
    return '#9CA3AF';
  };

  const handleExport = (options: any) => {
    setShowExportModal(false);
    
    // Simulate PDF generation
    setTimeout(() => {
      setSuccessMessage(`Generating ${options.format.toUpperCase()} report with ${options.dateRange === '7d' ? '7 days' : options.dateRange === '30d' ? '30 days' : options.dateRange === '90d' ? '90 days' : 'all'} of data...`);
      setShowSuccessMessage(true);
      
      // Simulate download after 2 seconds
      setTimeout(() => {
        setSuccessMessage(`${options.format.toUpperCase()} report downloaded successfully!`);
        setShowSuccessMessage(true);
      }, 2000);
    }, 500);
  };

  const handleShare = (options: any) => {
    setShowShareModal(false);
    
    // Simulate sharing process
    setTimeout(() => {
      setSuccessMessage('Preparing report for your doctor...');
      setShowSuccessMessage(true);
      
      // Simulate successful share after 2 seconds
      setTimeout(() => {
        setSuccessMessage('Report shared successfully! Your doctor will be notified.');
        setShowSuccessMessage(true);
      }, 2000);
    }, 500);
  };

  // Format date labels based on period
  const formatDateLabel = (date: Date, index: number, total: number) => {
    if (selectedPeriod === '7D') {
      return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
    } else if (selectedPeriod === '30D') {
      // Show week intervals
      if (index % 7 === 0 || index === total - 1) {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
      return '';
    } else {
      // Show months only
      if (index === 0 || date.getDate() === 1) {
        return date.toLocaleDateString('en-US', { month: 'short' });
      }
      return '';
    }
  };

  // Get date range for subtitle
  const getDateRange = () => {
    if (moodTimelineData.length === 0) return '';
    const firstDate = moodTimelineData[0].date;
    const lastDate = moodTimelineData[moodTimelineData.length - 1].date;
    return `${firstDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${lastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${lastDate.getFullYear()}`;
  };

  // Calculate SVG path for smooth curve with proper mood trending
  const calculateSmoothPath = () => {
    if (moodTimelineData.length === 0) return '';
    
    const width = 700;
    const height = 300;
    const padding = { top: 40, right: 40, bottom: 60, left: 60 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;
    
    const points = moodTimelineData.map((d, i) => {
      // Invert score for negative moods so they trend downward
      const adjustedScore = negativeMoods.includes(d.mood) ? (10 - d.score) : d.score;
      
      return {
        x: padding.left + (i / (moodTimelineData.length - 1)) * graphWidth,
        y: padding.top + (1 - adjustedScore / 10) * graphHeight
      };
    });
    
    // Create smooth curve using cubic Bezier
    let path = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const next = points[i + 1];
      
      // Calculate control points for smooth curve
      const cp1x = prev.x + (curr.x - prev.x) / 3;
      const cp1y = prev.y;
      const cp2x = curr.x - (next ? (next.x - prev.x) : (curr.x - prev.x)) / 3;
      const cp2y = curr.y;
      
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    
    return path;
  };

  const handlePointHover = (event: React.MouseEvent, data: any, index: number) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const graphRect = event.currentTarget.closest('svg')?.getBoundingClientRect();
    
    if (graphRect) {
      setTooltipPosition({
        x: rect.left - graphRect.left + rect.width / 2,
        y: rect.top - graphRect.top
      });
      setHoveredPoint({ x: rect.left, y: rect.top, data });
    }
  };

  const handlePointLeave = () => {
    setHoveredPoint(null);
    setTooltipPosition(null);
  };

  // Close tooltip when clicking elsewhere
  const handleBackgroundClick = () => {
    setHoveredPoint(null);
    setTooltipPosition(null);
    setSymptomHoveredPoint(null);
  };

  useEffect(() => {
    if (noDataToast) {
      const timer = setTimeout(() => setNoDataToast(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [noDataToast]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pb-20" onClick={handleBackgroundClick}>
      <TopHeader />

      <SuccessMessage
        isVisible={showSuccessMessage}
        message={successMessage}
        onClose={() => setShowSuccessMessage(false)}
      />

      <div className="pt-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">MyTracker</h1>
            <p className="text-sm text-gray-600">Track your wellness journey and discover insights</p>
          </div>

          {/* Main Navigation Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className="px-5 py-3 rounded-t-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all relative flex items-center gap-2"
              style={{
                color: activeTab === 'overview' ? '#FF1493' : '#666666',
                borderBottom: activeTab === 'overview' ? '3px solid #FF1493' : '3px solid transparent'
              }}
            >
              <i className="ri-line-chart-line text-base" style={{ color: activeTab === 'overview' ? '#FF1493' : '#666666' }}></i>
              Overview
            </button>
            <button
              onClick={() => setActiveTab('mood')}
              className="px-5 py-3 rounded-t-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all relative"
              style={{
                color: activeTab === 'mood' ? '#FF1493' : '#666666',
                borderBottom: activeTab === 'mood' ? '3px solid #FF1493' : '3px solid transparent'
              }}
            >
              😊 Mood
            </button>
            <button
              onClick={() => setActiveTab('journal')}
              className="px-5 py-3 rounded-t-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all relative"
              style={{
                color: activeTab === 'journal' ? '#FF1493' : '#666666',
                borderBottom: activeTab === 'journal' ? '3px solid #FF1493' : '3px solid transparent'
              }}
            >
              📖 Journal
            </button>
            <button
              onClick={() => setActiveTab('symptoms')}
              className="px-5 py-3 rounded-t-lg text-sm font-semibold cursor-pointer whitespace-nowrap transition-all relative"
              style={{
                color: activeTab === 'symptoms' ? '#FF1493' : '#666666',
                borderBottom: activeTab === 'symptoms' ? '3px solid #FF1493' : '3px solid transparent'
              }}
            >
              💊 Symptoms
            </button>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Key Metrics Dashboard */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                      <span className="text-lg">🔥</span>
                    </div>
                    <span className="text-xs text-gray-600">Streak</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">7</p>
                  <p className="text-xs text-gray-500">days</p>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-lg">😊</span>
                    </div>
                    <span className="text-xs text-gray-600">Avg Mood</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">7.2</p>
                  <p className="text-xs text-green-600">↑ 0.8 this week</p>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-lg">📖</span>
                    </div>
                    <span className="text-xs text-gray-600">Entries</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">28</p>
                  <p className="text-xs text-gray-500">this month</p>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                      <span className="text-lg">💊</span>
                    </div>
                    <span className="text-xs text-gray-600">Symptoms</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-xs text-gray-500">tracked</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate('/symptom-tracker')}
                  className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
                    <i className="ri-heart-pulse-line text-white text-2xl"></i>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">Track Symptoms</h3>
                  <p className="text-xs text-white/90">Log physical symptoms</p>
                </button>

                <button
                  onClick={() => navigate('/journal-entry')}
                  className="bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-3">
                    <i className="ri-quill-pen-line text-white text-2xl"></i>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">Write Journal</h3>
                  <p className="text-xs text-white/90">Express your thoughts</p>
                </button>
              </div>

              {/* AI Insights Section */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                      <span className="text-xl">💡</span>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">AI Insights</h2>
                      <p className="text-xs text-gray-500">Personalized for you</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('/insights')}
                    className="text-sm font-semibold text-pink-500 hover:text-pink-600 cursor-pointer whitespace-nowrap flex items-center gap-1"
                  >
                    View All
                    <i className="ri-arrow-right-line"></i>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {topInsights.map(insight => (
                    <div key={insight.id}>
                      <InsightCard
                        type={insight.type}
                        title={insight.title}
                        description={insight.description}
                        actionButton={
                          insight.id === '4' ? {
                            label: 'Set Reminder',
                            onClick: () => navigate('/settings')
                          } : insight.id === '5' ? {
                            label: 'Join Group',
                            onClick: () => navigate('/community')
                          } : undefined
                        }
                        onFeedback={(helpful) => console.log('Feedback:', helpful)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Summary */}
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold mb-1">This Week's Summary</h3>
                    <p className="text-sm text-white/80">Dec 16 - Dec 22</p>
                  </div>
                  <button 
                    onClick={() => navigate('/weekly-digest')}
                    className="px-3 py-1.5 bg-white/20 rounded-lg text-xs font-medium hover:bg-white/30 cursor-pointer whitespace-nowrap"
                  >
                    Full Report
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-white/10 rounded-xl p-3">
                    <p className="text-2xl font-bold">7</p>
                    <p className="text-xs text-white/80">Moods logged</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3">
                    <p className="text-2xl font-bold">5</p>
                    <p className="text-xs text-white/80">Journal entries</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3">
                    <p className="text-2xl font-bold">85%</p>
                    <p className="text-xs text-white/80">Med adherence</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  <p className="text-sm">Most frequent mood: <span className="font-semibold">Hopeful</span></p>
                </div>
              </div>

              {/* Context Correlations */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">What Affects Your Mood</h3>
                
                <div className="space-y-3">
                  {correlations.slice(0, 3).map((item, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200">
                            <span className="text-xl">{item.icon}</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{
                          backgroundColor: item.impact === 'positive' ? '#D1FAE5' : '#FEE2E2',
                          color: item.impact === 'positive' ? '#22C55E' : '#EF4444'
                        }}>
                          <span className="text-xs font-semibold">{item.percentage}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 ml-13">{item.description}</p>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setActiveTab('mood')}
                  className="w-full mt-4 py-2 text-sm font-medium text-pink-500 hover:text-pink-600 cursor-pointer"
                >
                  View All Correlations →
                </button>
              </div>
            </div>
          )}

          {/* MOOD TAB */}
          {activeTab === 'mood' && (
            <div className="space-y-6" onClick={(e) => e.stopPropagation()}>
              {/* Period Selector */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {(['7D', '30D', '90D', '1Y'] as const).map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap transition-all"
                    style={{
                      backgroundColor: selectedPeriod === period ? 'transparent' : 'white',
                      color: selectedPeriod === period ? '#FF1493' : '#666666',
                      border: selectedPeriod === period ? '2px solid #FF1493' : '1px solid #E5E7EB'
                    }}
                  >
                    {period === '7D' ? '7 Days' : period === '30D' ? '30 Days' : period === '90D' ? '90 Days' : '1 Year'}
                  </button>
                ))}
              </div>

              {/* Mood Trends Graph */}
              <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Mood Trends</h2>
                <p className="text-sm text-gray-500 mb-6">{getDateRange()}</p>
                
                <div className="relative w-full" style={{ height: 'auto', minHeight: '200px' }} onClick={(e) => e.stopPropagation()}>
                  {moodTimelineData.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <i className="ri-question-line text-4xl text-gray-400"></i>
                      </div>
                      <p className="text-lg font-medium text-gray-900 mb-2">Start tracking your mood</p>
                      <p className="text-sm text-gray-500 mb-6">See your patterns over time</p>
                      <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-medium hover:shadow-lg transition-all">
                        Log Your First Mood
                      </button>
                    </div>
                  ) : (
                    <svg 
                      width="100%" 
                      viewBox="0 0 800 180" 
                      preserveAspectRatio="xMidYMid meet"
                      className="w-full h-auto"
                    >
                      <defs>
                        {/* Gradient for high mood */}
                        <linearGradient id="highMoodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#4CAF50" />
                          <stop offset="100%" stopColor="#8BC34A" />
                        </linearGradient>
                        
                        {/* Gradient for neutral mood */}
                        <linearGradient id="neutralMoodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FFA726" />
                          <stop offset="100%" stopColor="#FFB74D" />
                        </linearGradient>
                        
                        {/* Gradient for low mood */}
                        <linearGradient id="lowMoodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#64B5F6" />
                          <stop offset="100%" stopColor="#42A5F5" />
                        </linearGradient>

                        {/* Area fill gradients with opacity */}
                        <linearGradient id="areaFillHigh" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#4CAF50" stopOpacity="0" />
                        </linearGradient>
                        
                        <linearGradient id="areaFillNeutral" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#FFA726" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#FFA726" stopOpacity="0" />
                        </linearGradient>
                        
                        <linearGradient id="areaFillLow" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#42A5F5" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#42A5F5" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Background */}
                      <rect width="800" height="180" fill="#F9F7FB" rx="16" />

                      {/* Horizontal grid lines */}
                      {[0, 2, 4, 6, 8, 10].map((score) => {
                        const y = 20 + (1 - score / 10) * 120;
                        return (
                          <line
                            key={score}
                            x1="60"
                            y1={y}
                            x2="740"
                            y2={y}
                            stroke="#F5F5F5"
                            strokeWidth="1"
                          />
                        );
                      })}

                      {/* Y-axis emoji indicators */}
                      <text x="30" y="35" fontSize="20" opacity="0.8">😊</text>
                      <text x="30" y="65" fontSize="20" opacity="0.8">🙂</text>
                      <text x="30" y="95" fontSize="20" opacity="0.8">😐</text>
                      <text x="30" y="125" fontSize="20" opacity="0.8">😟</text>
                      <text x="30" y="145" fontSize="20" opacity="0.8">😢</text>

                      {/* Area fill */}
                      {moodTimelineData.map((d, i) => {
                        if (i === 0) return null;
                        const prevData = moodTimelineData[i - 1];
                        const x1 = 60 + ((i - 1) / (moodTimelineData.length - 1)) * 680;
                        const y1 = 20 + (1 - prevData.score / 10) * 120;
                        const x2 = 60 + (i / (moodTimelineData.length - 1)) * 680;
                        const y2 = 20 + (1 - d.score / 10) * 120;
                        
                        const avgScore = (prevData.score + d.score) / 2;
                        const fillGradient = avgScore >= 7 ? 'url(#areaFillHigh)' : avgScore >= 5 ? 'url(#areaFillNeutral)' : 'url(#areaFillLow)';
                        
                        return (
                          <path
                            key={`area-${i}`}
                            d={`M ${x1} ${y1} L ${x2} ${y2} L ${x2} 140 L ${x1} 140 Z`}
                            fill={fillGradient}
                          />
                        );
                      })}

                      {/* Line path */}
                      {moodTimelineData.map((d, i) => {
                        if (i === 0) return null;
                        const prevData = moodTimelineData[i - 1];
                        const x1 = 60 + ((i - 1) / (moodTimelineData.length - 1)) * 680;
                        const y1 = 20 + (1 - prevData.score / 10) * 120;
                        const x2 = 60 + (i / (moodTimelineData.length - 1)) * 680;
                        const y2 = 20 + (1 - d.score / 10) * 120;
                        
                        // Control points for smooth curve
                        const cp1x = x1 + (x2 - x1) / 3;
                        const cp1y = y1;
                        const cp2x = x2 - (x2 - x1) / 3;
                        const cp2y = y2;
                        
                        const avgScore = (prevData.score + d.score) / 2;
                        const strokeGradient = avgScore >= 7 ? 'url(#highMoodGradient)' : avgScore >= 5 ? 'url(#neutralMoodGradient)' : 'url(#lowMoodGradient)';
                        
                        return (
                          <path
                            key={`line-${i}`}
                            d={`M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`}
                            stroke={strokeGradient}
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        );
                      })}

                      {/* Data points */}
                      {moodTimelineData.map((d, i) => {
                        const x = 60 + (i / (moodTimelineData.length - 1)) * 680;
                        const y = 20 + (1 - d.score / 10) * 120;
                        const isHovered = hoveredPoint?.data === d;
                        
                        return (
                          <g key={`point-${i}`}>
                            {/* Outer circle (colored stroke) */}
                            <circle
                              cx={x}
                              cy={y}
                              r={isHovered ? 12 : 8}
                              fill="white"
                              stroke={d.color}
                              strokeWidth="2"
                              style={{
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                filter: isHovered ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' : 'none'
                              }}
                              onTouchStart={(e) => {
                                e.preventDefault();
                                handlePointHover(e as any, d, i);
                              }}
                              onClick={(e) => handlePointHover(e, d, i)}
                            />
                            
                            {/* Hover emoji */}
                            {isHovered && (
                              <text
                                x={x}
                                y={y - 30}
                                fontSize="32"
                                textAnchor="middle"
                                style={{
                                  animation: 'slideUpFadeIn 0.2s ease-out'
                                }}
                              >
                                {d.emoji}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      {/* X-axis date labels */}
                      {moodTimelineData.map((d, i) => {
                        const x = 60 + (i / (moodTimelineData.length - 1)) * 680;
                        const label = formatDateLabel(d.date, i, moodTimelineData.length);
                        const isToday = d.date.toDateString() === new Date().toDateString();
                        
                        if (!label) return null;
                        
                        return (
                          <text
                            key={`label-${i}`}
                            x={x}
                            y="165"
                            fontSize="11"
                            fontWeight={isToday ? '700' : '500'}
                            fill={isToday ? '#E91E63' : '#666666'}
                            textAnchor="middle"
                          >
                            {label}
                          </text>
                        );
                      })}
                    </svg>
                  )}

                  {/* Tooltip - DISAPPEARS ON OUTSIDE CLICK */}
                  {hoveredPoint && tooltipPosition && (
                    <div
                      className="absolute bg-white rounded-xl shadow-2xl pointer-events-none z-10"
                      style={{
                        left: `${tooltipPosition.x}px`,
                        top: `${tooltipPosition.y - 20}px`,
                        transform: 'translate(-50%, -100%)',
                        maxWidth: '400px',
                        width: '380px'
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Arrow pointer */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
                        <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white"></div>
                      </div>
                      
                      {/* Content - COMPACT VERSION */}
                      <div className="p-4">
                        <div className="flex gap-3 mb-3">
                          {/* Profile and mood info */}
                          <div className="flex-shrink-0">
                            <div className="relative">
                              <div 
                                className="w-12 h-12 rounded-full p-0.5"
                                style={{ backgroundColor: hoveredPoint.data.color }}
                              >
                                <img
                                  src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20healthcare%20patient&width=144&height=144&seq=tooltip-profile-001&orientation=squarish"
                                  alt="Profile"
                                  className="w-full h-full rounded-full object-cover border-2 border-white"
                                />
                              </div>
                              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                                <div 
                                  className="absolute inset-0 rounded-full"
                                  style={{ 
                                    border: `2px solid ${hoveredPoint.data.color}`,
                                    backgroundColor: 'white'
                                  }}
                                ></div>
                                <span className="text-base relative z-10">{hoveredPoint.data.emoji}</span>
                              </div>
                            </div>
                          </div>

                          {/* Caption bubble */}
                          <div className="flex-1">
                            <div className="relative bg-gray-100 rounded-xl rounded-tl-sm p-3">
                              <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                              
                              <p className="text-xs font-medium mb-1">
                                <span className="text-gray-900">You're </span>
                                <span style={{ color: hoveredPoint.data.color }}>{hoveredPoint.data.mood}</span>
                              </p>
                              <p className="text-sm text-gray-800 leading-relaxed">{hoveredPoint.data.note}</p>
                            </div>
                            
                            {/* Intensity and timestamp */}
                            <div className="flex items-center justify-between gap-3 px-1 mt-2">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-500">Intensity:</span>
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((level) => (
                                    <div
                                      key={level}
                                      className={`rounded-full ${level <= hoveredPoint.data.intensity ? 'w-2 h-2' : 'w-1.5 h-1.5'}`}
                                      style={{
                                        backgroundColor: level <= hoveredPoint.data.intensity
                                          ? level <= 2 ? '#93C5FD' : level <= 3 ? '#60A5FA' : level <= 4 ? '#FB923C' : '#EF4444'
                                          : '#E5E7EB'
                                      }}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-gray-500">{hoveredPoint.data.timestamp}</p>
                            </div>
                          </div>
                        </div>

                        {/* Context Tags - USING EXACT CUSTOM TAGS */}
                        {hoveredPoint.data.contextTags && hoveredPoint.data.contextTags.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-medium text-gray-500 mb-1">Context Tags</p>
                            <div className="flex flex-wrap gap-1">
                              {hoveredPoint.data.contextTags.map((tag: string, index: number) => (
                                <span
                                  key={index}
                                  className="px-2 py-0.5 rounded-full text-xs font-medium border"
                                  style={{
                                    backgroundColor: hoveredPoint.data.color + '20',
                                    color: hoveredPoint.data.color,
                                    borderColor: hoveredPoint.data.color + '40'
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Mood Distribution */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Mood Breakdown</h3>
                <p className="text-sm text-gray-500 mb-4">Last 30 days</p>
                
                <div className="space-y-3">
                  {[
                    { emoji: '😊', mood: 'Happy', percentage: 25, color: moodColors['Happy'] },
                    { emoji: '🌱', mood: 'Hopeful', percentage: 20, color: moodColors['Hopeful'] },
                    { emoji: '🙏', mood: 'Grateful', percentage: 15, color: moodColors['Grateful'] },
                    { emoji: '😐', mood: 'Neutral', percentage: 12, color: moodColors['Neutral'] },
                    { emoji: '😟', mood: 'Worried', percentage: 10, color: moodColors['Worried'] },
                    { emoji: '😰', mood: 'Anxious', percentage: 8, color: moodColors['Anxious'] },
                    { emoji: '😢', mood: 'Sad', percentage: 5, color: moodColors['Sad'] },
                    { emoji: '😤', mood: 'Frustrated', percentage: 3, color: moodColors['Frustrated'] },
                    { emoji: '😡', mood: 'Angry', percentage: 1, color: moodColors['Angry'] },
                    { emoji: '😓', mood: 'Overwhelmed', percentage: 1, color: moodColors['Overwhelmed'] }
                  ].map((item) => (
                    <div key={item.mood}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{item.emoji}</span>
                          <span className="text-sm font-medium text-gray-900">{item.mood}</span>
                        </div>
                        <span className="text-sm font-semibold" style={{ color: item.color }}>{item.percentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all"
                          style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mood Calendar */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Mood Calendar</h3>
                
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-left-s-line text-xl text-gray-700"></i>
                  </button>
                  <h4 className="text-base font-bold text-gray-900">
                    {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h4>
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-right-s-line text-xl text-gray-700"></i>
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-xs font-semibold py-2 text-gray-500">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                    <div key={`empty-${index}`}></div>
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const mood = getMoodForDate(day);
                    const today = new Date();
                    const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
                    const isToday = day === today.getDate() && 
                                    selectedMonth.getMonth() === today.getMonth() &&
                                    selectedMonth.getFullYear() === today.getFullYear();
                    const isFuture = currentDate > today;
                    
                    return (
                      <div
                        key={day}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isFuture && mood) {
                            setSelectedDate(currentDate);
                            setShowDateDetail(true);
                          }
                        }}
                        className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-transform ${
                          !isFuture && mood ? 'cursor-pointer hover:scale-105' : ''
                        }`}
                        style={{
                          backgroundColor: mood ? `${mood.color}15` : isFuture ? '#F9FAFB' : '#FFFFFF',
                          border: isToday && mood ? `2px solid ${mood.color}` : '1px solid #E5E7EB',
                          opacity: isFuture ? 0.4 : 1
                        }}
                      >
                        <span className="text-xs font-semibold mb-1 text-gray-900">{day}</span>
                        {mood && <span className="text-lg">{mood.emoji}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Context Correlations */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">What Affects Your Mood</h3>
                
                <div className="space-y-3">
                  {correlations.map((item, index) => (
                    <div 
                      key={index}
                      className="p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200">
                            <span className="text-xl">{item.icon}</span>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{
                          backgroundColor: item.impact === 'positive' ? '#D1FAE5' : '#FEE2E2',
                          color: item.impact === 'positive' ? '#22C55E' : '#EF4444'
                        }}>
                          <span className="text-xs font-semibold">{item.percentage}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 ml-13">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* JOURNAL TAB */}
          {activeTab === 'journal' && (
            <div className="space-y-6">
              {/* Journal Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-indigo-600 mb-1">28</p>
                  <p className="text-xs text-gray-600">Total entries</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-pink-600 mb-1">12</p>
                  <p className="text-xs text-gray-600">Longest streak</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-orange-600 mb-1">Sun</p>
                  <p className="text-xs text-gray-600">Most active</p>
                </div>
              </div>

              {/* Quick Access */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate('/journal-entry')}
                  className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-quill-pen-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">New Entry</p>
                </button>

                <button
                  onClick={() => navigate('/journal-library')}
                  className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-book-open-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">View Library</p>
                </button>
              </div>

              {/* Word Cloud */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Word Cloud</h3>
                <p className="text-sm text-gray-500 mb-4">Most frequently used words</p>
                
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 min-h-64 flex flex-wrap items-center justify-center gap-3">
                  {wordCloudData.map((item) => (
                    <span
                      key={item.word}
                      onClick={() => setSelectedWord(item.word)}
                      className="font-bold cursor-pointer hover:scale-110 transition-transform"
                      style={{
                        fontSize: `${item.size}px`,
                        color: getWordColor(item.sentiment)
                      }}
                    >
                      {item.word}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-600">Positive</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-gray-600">Negative</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                    <span className="text-gray-600">Neutral</span>
                  </div>
                </div>
              </div>

              {/* Entry Frequency */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Entry Frequency</h3>
                <p className="text-sm text-gray-500 mb-4">When you journal most</p>
                
                <div className="space-y-3">
                  {journalFrequency.map((item) => (
                    <div key={item.day}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">{item.day}</span>
                        <span className="text-sm font-semibold text-indigo-600">{item.count} entries</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all bg-indigo-600"
                          style={{ width: `${(item.count / maxJournalCount) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-purple-50 rounded-xl">
                  <p className="text-sm font-medium text-indigo-600">
                    💡 You journal most on Sundays
                  </p>
                  <p className="text-xs mt-1 text-gray-600">
                    You journal 60% more on difficult days
                  </p>
                </div>
              </div>

              {/* Common Themes */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Common Themes</h3>
                <p className="text-sm text-gray-500 mb-4">Topics you write about most</p>
                
                <div className="space-y-3">
                  {themes.map((theme) => (
                    <div 
                      key={theme.name}
                      onClick={() => setSelectedTheme(theme.name)}
                      className="p-4 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-900">{theme.name}</span>
                        <span className="text-sm font-bold" style={{ color: theme.color }}>{theme.count} entries</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            width: `${(theme.count / 18) * 100}%`,
                            backgroundColor: theme.color
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NEW: Journal Calendar */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Journal Calendar</h3>
                
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-left-s-line text-xl text-gray-700"></i>
                  </button>
                  <h4 className="text-base font-bold text-gray-900">
                    {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h4>
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-right-s-line text-xl text-gray-700"></i>
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-xs font-semibold py-2 text-gray-500">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                    <div key={`empty-${index}`}></div>
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const mood = getMoodForDate(day);
                    const today = new Date();
                    const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
                    const isToday = day === today.getDate() && 
                                    selectedMonth.getMonth() === today.getMonth() &&
                                    selectedMonth.getFullYear() === today.getFullYear();
                    const isFuture = currentDate > today;
                    const hasJournal = mood?.hasJournal;
                    
                    return (
                      <div
                        key={day}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isFuture && hasJournal) {
                            setSelectedDate(currentDate);
                            setShowDateDetail(true);
                          }
                        }}
                        className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-transform ${
                          !isFuture && hasJournal ? 'cursor-pointer hover:scale-105' : ''
                        }`}
                        style={{
                          backgroundColor: hasJournal ? '#EDE9FE' : isFuture ? '#F9FAFB' : '#FFFFFF',
                          border: isToday && hasJournal ? '2px solid #9333EA' : '1px solid #E5E7EB',
                          opacity: isFuture ? 0.4 : 1
                        }}
                      >
                        <span className="text-xs font-semibold mb-1 text-gray-900">{day}</span>
                        {hasJournal && <i className="ri-book-open-line text-base text-purple-600"></i>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SYMPTOMS TAB */}
          {activeTab === 'symptoms' && (
            <div className="space-y-6" onClick={(e) => e.stopPropagation()}>
              {/* Symptom Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-pink-600 mb-1">12</p>
                  <p className="text-xs text-gray-600">Tracked</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-orange-600 mb-1">6.5</p>
                  <p className="text-xs text-gray-600">Avg intensity</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <p className="text-2xl font-bold text-blue-600 mb-1">85%</p>
                  <p className="text-xs text-gray-600">Med adherence</p>
                </div>
              </div>

              {/* Quick Actions - MATCHING COLORS */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => navigate('/symptom-tracker')}
                  className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-heart-pulse-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">Log Symptoms</p>
                </button>

                <button
                  onClick={() => navigate('/symptom-history')}
                  className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl p-4 text-left cursor-pointer active:scale-95 transition-transform shadow-md"
                >
                  <i className="ri-line-chart-line text-white text-2xl mb-2 block"></i>
                  <p className="text-sm font-bold text-white">View History</p>
                </button>
              </div>

              {/* Recent Symptoms */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Symptoms</h3>
                
                <div className="space-y-3">
                  {[
                    { date: 'Today, 2:30 PM', symptom: 'Headache', intensity: 7, color: '#EF4444' },
                    { date: 'Today, 9:00 AM', symptom: 'Fatigue', intensity: 6, color: '#F59E0B' },
                    { date: 'Yesterday, 8:00 PM', symptom: 'Nausea', intensity: 5, color: '#F59E0B' }
                  ].map((item, index) => (
                    <div key={index} className="p-4 rounded-xl bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{item.symptom}</p>
                          <p className="text-xs text-gray-500">{item.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold" style={{ color: item.color }}>{item.intensity}/10</p>
                          <p className="text-xs text-gray-500">Intensity</p>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full"
                          style={{ width: `${item.intensity * 10}%`, backgroundColor: item.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => navigate('/symptom-history')}
                  className="w-full mt-4 py-2 text-sm font-medium text-pink-500 hover:text-pink-600 cursor-pointer"
                >
                  View All Symptoms →
                </button>
              </div>

              {/* Symptom Patterns */}
              <div className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl p-5 border border-pink-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Symptom Patterns</h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">🌙</span>
                      <p className="text-sm font-semibold text-gray-900">Evening symptoms</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      Your symptoms are 40% worse in the evening
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">💊</span>
                      <p className="text-sm font-semibold text-gray-900">Medication helps</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      Symptoms reduce by 60% when medication is taken on time
                    </p>
                  </div>
                </div>
              </div>

              {/* NEW: Symptoms Calendar */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Symptoms Calendar</h3>
                
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-left-s-line text-xl text-gray-700"></i>
                  </button>
                  <h4 className="text-base font-bold text-gray-900">
                    {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h4>
                  <button 
                    onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                  >
                    <i className="ri-arrow-right-s-line text-xl text-gray-700"></i>
                  </button>
                </div>

                {/* Calendar Grid with Pain Intensity Colors */}
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center text-xs font-semibold py-2 text-gray-500">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                    <div key={`empty-${index}`}></div>
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, index) => {
                    const day = index + 1;
                    const mood = getMoodForDate(day);
                    const today = new Date();
                    const currentDate = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
                    const isToday = day === today.getDate() && 
                                    selectedMonth.getMonth() === today.getMonth() &&
                                    selectedMonth.getFullYear() === today.getFullYear();
                    const isFuture = currentDate > today;
                    const hasSymptom = mood?.hasSymptom;
                    
                    // Generate pain intensity (1-10)
                    const seed = day + selectedMonth.getMonth() * 100;
                    const painIntensity = hasSymptom ? Math.floor((Math.sin(seed * 4) * 10000 % 1) * 10) + 1 : 0;
                    const painColor = painIntensity >= 8 ? '#EF4444' : painIntensity >= 5 ? '#F59E0B' : '#10B981';
                    
                    return (
                      <div
                        key={day}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isFuture && hasSymptom) {
                            setSelectedSymptomDate(currentDate);
                            setShowSymptomDateDetail(true);
                          }
                        }}
                        className={`aspect-square rounded-xl flex flex-col items-center justify-center transition-transform ${
                          !isFuture && hasSymptom ? 'cursor-pointer hover:scale-105' : ''
                        }`}
                        style={{
                          backgroundColor: hasSymptom ? `${painColor}20` : isFuture ? '#F9FAFB' : '#FFFFFF',
                          border: isToday && hasSymptom ? `2px solid ${painColor}` : '1px solid #E5E7EB',
                          opacity: isFuture ? 0.4 : 1
                        }}
                      >
                        <span className="text-xs font-semibold mb-1 text-gray-900">{day}</span>
                        {hasSymptom && (
                          <div className="flex items-center gap-0.5">
                            <i className="ri-medicine-bottle-line text-xs" style={{ color: painColor }}></i>
                            <span className="text-xs font-bold" style={{ color: painColor }}>{painIntensity}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="mt-4 flex items-center justify-center gap-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-600">Low (1-4)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-600">Moderate (5-7)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-gray-600">High (8-10)</span>
                  </div>
                </div>
              </div>

              {/* NEW: Symptom Trends Graph */}
              <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Symptom Trends</h2>
                <p className="text-sm text-gray-500 mb-6">Pain intensity over the last 30 days</p>
                
                <div className="relative w-full" style={{ height: 'auto', minHeight: '200px' }} onClick={(e) => e.stopPropagation()}>
                  <svg 
                    width="100%" 
                    viewBox="0 0 800 180" 
                    preserveAspectRatio="xMidYMid meet"
                    className="w-full h-auto"
                  >
                    {/* Background */}
                    <rect width="800" height="180" fill="#F9F7FB" rx="16" />

                    {/* Horizontal grid lines */}
                    {[0, 2, 4, 6, 8, 10].map((score) => {
                      const y = 20 + (1 - score / 10) * 120;
                      return (
                        <line
                          key={score}
                          x1="60"
                          y1={y}
                          x2="740"
                          y2={y}
                          stroke="#F5F5F5"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Y-axis indicators */}
                    <text x="30" y="35" fontSize="20" opacity="0.8">😊</text>
                    <text x="30" y="65" fontSize="20" opacity="0.8">🙂</text>
                    <text x="30" y="95" fontSize="20" opacity="0.8">😐</text>
                    <text x="30" y="125" fontSize="20" opacity="0.8">😟</text>
                    <text x="30" y="145" fontSize="20" opacity="0.8">😢</text>

                    {/* Data points and line */}
                    {[7, 5, 8, 6, 4, 7, 9, 6, 5, 7].map((intensity, idx) => {
                      const x = 60 + (idx / 9) * 680;
                      const y = 20 + (1 - intensity / 10) * 120;
                      const nextIntensity = idx < 9 ? [7, 5, 8, 6, 4, 7, 9, 6, 5, 7][idx + 1] : intensity;
                      const nextX = 60 + ((idx + 1) / 9) * 680;
                      const nextY = 20 + (1 - nextIntensity / 10) * 120;
                      const color = intensity >= 8 ? '#EF4444' : intensity >= 5 ? '#F59E0B' : '#10B981';
                      const isHovered = symptomHoveredPoint?.index === idx;
                      
                      return (
                        <g key={idx}>
                          {/* Line to next point */}
                          {idx < 9 && (
                            <line
                              x1={x}
                              y1={y}
                              x2={nextX}
                              y2={nextY}
                              stroke={color}
                              strokeWidth="3"
                              strokeLinecap="round"
                            />
                          )}
                          {/* Point */}
                          <circle
                            cx={x}
                            cy={y}
                            r={isHovered ? 12 : 8}
                            fill="white"
                            stroke={color}
                            strokeWidth="2"
                            style={{
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              filter: isHovered ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' : 'none'
                            }}
                            onMouseEnter={(e) => {
                              e.stopPropagation();
                              setSymptomHoveredPoint({
                                index: idx,
                                painArea: 'Lower Back',
                                painType: 'Dull, Aching',
                                intensity: intensity,
                                symptoms: ['Fatigue', 'Headache'],
                                notes: 'Pain worse in the morning',
                                hasJournal: idx % 3 === 0,
                                date: `Day ${idx + 1}`
                              });
                            }}
                            onMouseLeave={() => setSymptomHoveredPoint(null)}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSymptomHoveredPoint({
                                index: idx,
                                painArea: 'Lower Back',
                                painType: 'Dull, Aching',
                                intensity: intensity,
                                symptoms: ['Fatigue', 'Headache'],
                                notes: 'Pain worse in the morning',
                                hasJournal: idx % 3 === 0,
                                date: `Day ${idx + 1}`
                              });
                            }}
                          />
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Symptom Trends Tooltip - ENLARGED */}
                  {symptomHoveredPoint && (
                    <div
                      className="absolute bg-white rounded-xl shadow-2xl p-4 z-10"
                      style={{
                        left: '50%',
                        top: '10px',
                        transform: 'translateX(-50%)',
                        maxWidth: '400px',
                        width: '380px',
                        pointerEvents: 'none'
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-gray-500">Pain Area:</span>
                          <span className="text-sm font-semibold text-gray-900">{symptomHoveredPoint.painArea}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-gray-500">Pain Type:</span>
                          <span className="text-sm text-gray-900">{symptomHoveredPoint.painType}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-gray-500">Intensity:</span>
                          <span className="text-sm font-bold" style={{ 
                            color: symptomHoveredPoint.intensity >= 8 ? '#EF4444' : symptomHoveredPoint.intensity >= 5 ? '#F59E0B' : '#10B981'
                          }}>
                            {symptomHoveredPoint.intensity}/10
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-medium text-gray-500">Symptoms:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {symptomHoveredPoint.symptoms.map((symptom: string, idx: number) => (
                              <span key={idx} className="px-2 py-0.5 bg-pink-100 text-pink-700 rounded-full text-xs">
                                {symptom}
                              </span>
                            ))}
                          </div>
                        </div>
                        {symptomHoveredPoint.notes && (
                          <div>
                            <span className="text-xs font-medium text-gray-500">Notes:</span>
                            <p className="text-xs text-gray-700 mt-1">{symptomHoveredPoint.notes}</p>
                          </div>
                        )}
                        {/* Journal Icon - Opens Journal Reader */}
                        <div className="flex items-center justify-center pt-2 border-t border-gray-200">
                          <button
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                              symptomHoveredPoint.hasJournal
                                ? 'bg-purple-500 text-white cursor-pointer hover:bg-purple-600'
                                : 'bg-gray-200 text-gray-400 cursor-pointer'
                            }`}
                            disabled={!symptomHoveredPoint.hasJournal}
                            title={!symptomHoveredPoint.hasJournal ? 'No journal entry on this day' : 'View journal entry'}
                            onClick={(e) => {
                              if (symptomHoveredPoint.hasJournal) {
                                e.stopPropagation();
                                navigate('/journal-entry-detail/1');
                              }
                            }}
                            style={{ pointerEvents: 'auto' }}
                          >
                            <i className="ri-book-open-line text-sm"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Export & Share Actions */}
          <div className="space-y-3 mt-6">
            <button 
              onClick={() => setShowExportModal(true)}
              className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform border-2 border-pink-500 text-pink-500 whitespace-nowrap flex items-center justify-center gap-2 bg-white hover:bg-pink-50"
            >
              <i className="ri-file-download-line text-base"></i>
              Export Report
            </button>
            <button 
              onClick={() => setShowShareModal(true)}
              className="w-full py-3 rounded-xl text-sm font-semibold cursor-pointer active:scale-95 transition-transform whitespace-nowrap flex items-center justify-center gap-2 bg-pink-500 text-white hover:bg-pink-600"
            >
              <i className="ri-share-line text-base"></i>
              Share with Doctor
            </button>
          </div>
        </div>
      </div>

      <BottomNavigation />

      {/* Streak History Modal */}
      {showStreakHistory && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowStreakHistory(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            <h3 className="text-xl font-bold mb-4" style={{ color: '#003F7F' }}>Streak History</h3>
            
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">🔥</span>
                  <div>
                    <p className="text-lg font-bold" style={{ color: '#F59E0B' }}>Current Streak</p>
                    <p className="text-2xl font-bold" style={{ color: '#1F2937' }}>7 Days</p>
                  </div>
                </div>
                <p className="text-sm" style={{ color: '#666666' }}>Dec 16 - Dec 22, 2025</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="text-sm font-bold" style={{ color: '#9CA3AF' }}>Longest Streak</p>
                    <p className="text-xl font-bold" style={{ color: '#1F2937' }}>14 Days</p>
                  </div>
                </div>
                <p className="text-xs" style={{ color: '#666666' }}>Nov 1 - Nov 14, 2025</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm font-bold mb-2" style={{ color: '#1F2937' }}>Recent Streaks</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: '#666666' }}>Dec 9 - Dec 15</span>
                    <span className="text-xs font-semibold" style={{ color: '#F59E0B' }}>7 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: '#666666' }}>Nov 25 - Dec 5</span>
                    <span className="text-xs font-semibold" style={{ color: '#F59E0B' }}>11 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: '#666666' }}>Nov 1 - Nov 14</span>
                    <span className="text-xs font-semibold" style={{ color: '#F59E0B' }}>14 days 🏆</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Data Point Detail Modal */}
      {selectedDataPoint && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setSelectedDataPoint(null)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full" style={{ backgroundColor: '#E0E0E0' }}></div>
            </div>
            
            <div className="text-center mb-4">
              <span className="text-5xl mb-3 block">{selectedDataPoint.emoji}</span>
              <h3 className="text-xl font-bold mb-1" style={{ color: '#003F7F' }}>{selectedDataPoint.mood}</h3>
              <p className="text-sm text-xs text-white/80">{selectedDataPoint.date}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <i 
                    key={index}
                    className={`ri-star-${index < selectedDataPoint.score / 2 ? 'fill' : 'line'} text-lg`}
                    style={{ color: '#FBBF24' }}
                  ></i>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-sm font-semibold mb-2" style={{ color: '#1F2937' }}>Note:</p>
              <p className="text-sm" style={{ color: '#666666' }}>{selectedDataPoint.note}</p>
            </div>

            <button 
              onClick={() => setSelectedDataPoint(null)}
              className="w-full py-3 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: '#003F7F', color: 'white' }}
            >
              Close
            </button>
          </div>
        </>
      )}

      {/* Date Detail Modal - FIXED TO SHOW CORRECT MOOD DATA */}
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
              const dayData = getMoodForDate(selectedDate.getDate());
              if (!dayData) return null;

              // MOOD TAB - Show mood card
              if (activeTab === 'mood') {
                return (
                  <>
                    <div className="mb-4">
                      <div className="flex gap-4">
                        {/* Profile with mood */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div 
                              className="w-16 h-16 rounded-full p-0.5"
                              style={{ backgroundColor: dayData.color }}
                            >
                              <img
                                src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20healthcare%20patient&width=144&height=144&seq=date-detail-profile-001&orientation=squarish"
                                alt="Profile"
                                className="w-full h-full rounded-full object-cover border-2 border-white"
                              />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                              <div 
                                className="absolute inset-0 rounded-full"
                                style={{ border: `2px solid ${dayData.color}`, backgroundColor: 'white' }}
                              ></div>
                              <span className="text-base relative z-10">{dayData.emoji}</span>
                            </div>
                          </div>
                          <div className="mt-2 text-center">
                            <p className="font-semibold text-sm text-gray-900">You</p>
                          </div>
                        </div>

                        {/* Caption bubble */}
                        <div className="flex-1">
                          <div className="relative bg-gray-100 rounded-xl rounded-tl-sm p-4">
                            <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                            
                            <p className="text-xs font-medium mb-2">
                              <span className="text-gray-900">You're </span>
                              <span style={{ color: dayData.color }}>{dayData.name}</span>
                            </p>
                            <p className="text-sm text-gray-800 leading-relaxed">{dayData.note}</p>
                          </div>
                          
                          {/* Intensity and time */}
                          <div className="flex items-center justify-between gap-4 px-1 mt-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-500">Intensity:</span>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((level) => (
                                  <div
                                    key={level}
                                    className={`rounded-full ${level <= dayData.intensity ? 'w-2 h-2' : 'w-1.5 h-1.5'}`}
                                    style={{
                                      backgroundColor: level <= dayData.intensity
                                        ? level <= 2 ? '#93C5FD' : level <= 3 ? '#60A5FA' : level <= 4 ? '#FB923C' : '#EF4444'
                                        : '#E5E7EB'
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-xs text-gray-500">{dayData.timestamp}</p>
                          </div>
                        </div>
                      </div>

                      {/* Context Tags */}
                      <div className="mt-4">
                        <p className="text-xs font-medium text-gray-500 mb-2">Context Tags</p>
                        <div className="flex flex-wrap gap-2">
                          {dayData.contextTags.map((tag: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 rounded-full text-xs font-medium border"
                              style={{
                                backgroundColor: dayData.color + '20',
                                color: dayData.color,
                                borderColor: dayData.color + '40'
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Journal and Symptom Buttons */}
                    <div className="flex gap-3 mt-4">
                      <div className="flex-1 relative">
                        <button
                          onClick={() => {
                            if (dayData.hasJournal) {
                              navigate('/journal-entry-detail/1');
                            } else {
                              setNoDataToast('No journal entry on selected date found');
                            }
                          }}
                          className={`w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                            dayData.hasJournal
                              ? 'bg-purple-500 text-white cursor-pointer hover:bg-purple-600'
                              : 'bg-gray-200 text-gray-400 cursor-pointer'
                          }`}
                        >
                          <i className="ri-book-open-line text-lg"></i>
                          <span>Journal</span>
                        </button>
                        {/* Toast above button */}
                        {noDataToast === 'No journal entry on selected date found' && (
                          <div 
                            className="absolute bottom-full left-0 right-0 mb-2 px-3 py-2 rounded-lg shadow-lg"
                            style={{ backgroundColor: '#6B7280' }}
                          >
                            <p className="text-white text-xs font-medium text-center">{noDataToast}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 relative">
                        <button
                          onClick={() => {
                            if (dayData.hasSymptom) {
                              setShowDateDetail(false);
                              const symptomId = `symptom_${selectedDate.getFullYear()}_${selectedDate.getMonth() + 1}_${selectedDate.getDate()}`;
                              navigate(`/symptom-detail/${symptomId}`, { 
                                state: { 
                                  date: selectedDate,
                                  fromCalendar: true 
                                } 
                              });
                            } else {
                              setNoDataToast('No symptom logs on selected date found');
                            }
                          }}
                          className={`w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                            dayData.hasSymptom
                              ? 'bg-pink-500 text-white cursor-pointer hover:bg-pink-600'
                              : 'bg-gray-200 text-gray-400 cursor-pointer'
                          }`}
                        >
                          <i className="ri-capsule-line text-lg"></i>
                          <span>Symptoms</span>
                        </button>
                        {/* Toast above button */}
                        {noDataToast === 'No symptom logs on selected date found' && (
                          <div 
                            className="absolute bottom-full left-0 right-0 mb-2 px-3 py-2 rounded-lg shadow-lg"
                            style={{ backgroundColor: '#6B7280' }}
                          >
                            <p className="text-white text-xs font-medium text-center">{noDataToast}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                );
              }

              // JOURNAL TAB - Show journal card
              if (activeTab === 'journal' && dayData.hasJournal) {
                return (
                  <>
                    <div className="mb-4">
                      <div className="flex gap-4">
                        {/* Profile with journal emoji */}
                        <div className="flex-shrink-0">
                          <div className="relative">
                            <div 
                              className="w-16 h-16 rounded-full p-0.5"
                              style={{ backgroundColor: '#9333EA' }}
                            >
                              <img
                                src="https://readdy.ai/api/search-image?query=professional%20woman%20portrait%20headshot%20smiling%20confident%20natural%20lighting%20warm%20friendly%20approachable%20healthcare%20patient&width=144&height=144&seq=journal-detail-profile-001&orientation=squarish"
                                alt="Profile"
                                className="w-full h-full rounded-full object-cover border-2 border-white"
                              />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                              <div 
                                className="absolute inset-0 rounded-full"
                                style={{ border: '2px solid #9333EA', backgroundColor: 'white' }}
                              ></div>
                              <span className="text-base relative z-10">{dayData.journalEmoji}</span>
                            </div>
                          </div>
                          <div className="mt-2 text-center">
                            <p className="font-semibold text-sm text-gray-900">You</p>
                          </div>
                        </div>

                        {/* Journal content bubble */}
                        <div className="flex-1">
                          <div className="relative bg-gray-100 rounded-xl rounded-tl-sm p-4">
                            <div className="absolute -left-2 top-3 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-gray-100 border-b-8 border-b-transparent"></div>
                            
                            <p className="text-sm font-bold text-gray-900 mb-2">{dayData.journalTitle}</p>
                            <p className="text-sm text-gray-800 leading-relaxed">
                              {dayData.journalContent.slice(0, 150)}...
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-end gap-4 px-1 mt-2">
                            <p className="text-xs text-gray-500">{dayData.timestamp}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Journal and Symptom Buttons */}
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => navigate('/journal-entry-detail/1')}
                        className="flex-1 py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 bg-purple-500 text-white cursor-pointer hover:bg-purple-600"
                      >
                        <i className="ri-book-open-line text-lg"></i>
                        <span>Journal</span>
                      </button>

                      <button
                        onClick={() => {
                          if (dayData.hasSymptom) {
                            setShowDateDetail(false);
                            const symptomId = `symptom_${selectedDate.getFullYear()}_${selectedDate.getMonth() + 1}_${selectedDate.getDate()}`;
                            navigate(`/symptom-detail/${symptomId}`, { 
                              state: { 
                                date: selectedDate,
                                fromCalendar: true 
                              } 
                            });
                          }
                        }}
                        className="flex-1 py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 bg-pink-500 text-white cursor-pointer hover:bg-pink-600"
                      >
                        <i className="ri-capsule-line text-lg"></i>
                        <span>Symptoms</span>
                      </button>
                    </div>
                  </>
                );
              }

              return null;
            })()}
          </div>
        </>
      )}

      {/* NEW: Symptom Date Detail Modal */}
      {showSymptomDateDetail && selectedSymptomDate && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setShowSymptomDateDetail(false)}
          ></div>
          <div className="fixed left-0 right-0 bottom-0 bg-white rounded-t-3xl z-50 p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-center mb-4">
              <div className="w-10 h-1 rounded-full bg-gray-300"></div>
            </div>
            
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              {selectedSymptomDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </h3>

            {(() => {
              const dayData = getMoodForDate(selectedSymptomDate.getDate());
              if (!dayData || !dayData.hasSymptom) return null;

              const seed = selectedSymptomDate.getDate() + selectedMonth.getMonth() * 100;
              const painIntensity = Math.floor((Math.sin(seed * 4) * 10000 % 1) * 10) + 1;
              
              return (
                <>
                  <div className="mb-4 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-base font-semibold text-gray-900">Lower Back</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">
                          {painIntensity <= 2 ? '😐' : painIntensity <= 4 ? '😣' : painIntensity <= 6 ? '😖' : painIntensity <= 8 ? '😫' : '😱'}
                        </span>
                        <span className="text-lg font-bold text-red-600">{painIntensity}/10</span>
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
                          style={{ width: `${(painIntensity / 10) * 100}%` }}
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
                        if (dayData.hasJournal) {
                          setShowSymptomDateDetail(false);
                          navigate('/journal-entry-detail/1', { 
                            state: { 
                              date: selectedSymptomDate 
                            } 
                          });
                        }
                      }}
                      className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                        dayData.hasJournal
                          ? 'bg-purple-500 text-white cursor-pointer hover:bg-purple-600'
                          : 'bg-gray-300 text-gray-400 cursor-pointer'
                      }`}
                    >
                      <i className="ri-book-open-line text-xl"></i>
                    </button>

                    <button
                      onClick={() => {
                        setShowSymptomDateDetail(false);
                        const symptomId = `symptom_${selectedSymptomDate.getFullYear()}_${selectedSymptomDate.getMonth() + 1}_${selectedSymptomDate.getDate()}`;
                        navigate(`/symptom-detail/${symptomId}`, { 
                          state: { 
                            date: selectedSymptomDate,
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
                        setShowSymptomDateDetail(false);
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

      {/* Export Modal */}
      <ExportReportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExport}
      />

      {/* Share Modal */}
      <ShareWithDoctorModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        onShare={handleShare}
      />

      {/* No Data Toast */}
      {noDataToast && (
        <div 
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] px-6 py-3 rounded-full shadow-lg"
          style={{ backgroundColor: '#6B7280' }}
        >
          <p className="text-white text-xs font-medium">{noDataToast}</p>
        </div>
      )}
    </div>
  );
};

// Helper functions
function getDateRange() {
  return 'Dec 16 - Dec 22, 2024';
}

function handleExport(options: any) {
  console.log('Export', options);
}

function handleShare(options: any) {
  console.log('Share', options);
}

export default MyTrackerPage;