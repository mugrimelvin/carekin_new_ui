import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import InsightCard from '../../components/feature/InsightCard';
import { insightsMockData } from '../../mocks/insights';

const InsightsPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Insights', icon: '✨' },
    { id: 'pattern', label: 'Patterns', icon: '📊' },
    { id: 'behavioral', label: 'Behaviors', icon: '🧠' },
    { id: 'recommendation', label: 'Recommendations', icon: '💡' },
    { id: 'achievement', label: 'Achievements', icon: '🏆' },
    { id: 'community', label: 'Community', icon: '👥' }
  ];

  const filteredInsights = selectedCategory === 'all' 
    ? insightsMockData 
    : insightsMockData.filter(insight => insight.type === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopHeader />

      <div className="pt-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Enhanced Header */}
          <div className="mb-6">
            <button
              onClick={() => navigate('/mytracker')}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-3 cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
              Back to MyTracker
            </button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Insights</h1>
                <p className="text-sm text-gray-600">Personalized insights from your health data</p>
              </div>
            </div>
          </div>

          {/* Insight Summary Banner */}
          <div className="bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl p-5 mb-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-white/80 mb-1">This Week</p>
                <p className="text-2xl font-bold">5 New Insights</p>
              </div>
              <button
                onClick={() => navigate('/insights-settings')}
                className="px-4 py-2 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 cursor-pointer whitespace-nowrap"
              >
                Settings
              </button>
            </div>
            <p className="text-sm text-white/90">
              We've discovered new patterns in your mood and symptom data
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="px-4 py-2 rounded-full text-sm font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-2"
                style={{
                  backgroundColor: selectedCategory === category.id ? '#FF1493' : 'white',
                  color: selectedCategory === category.id ? 'white' : '#666666',
                  border: selectedCategory === category.id ? 'none' : '1px solid #E5E7EB'
                }}
              >
                <span>{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>

          {/* Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {filteredInsights.map((insight) => (
              <InsightCard
                key={insight.id}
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
                  } : insight.id === '10' ? {
                    label: 'Read Article',
                    onClick: () => navigate('/community')
                  } : insight.id === '14' ? {
                    label: 'Try Tracker',
                    onClick: () => navigate('/symptom-tracker')
                  } : undefined
                }
                onFeedback={(helpful) => console.log('Feedback:', helpful)}
              />
            ))}
          </div>

          {filteredInsights.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="ri-lightbulb-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No insights yet</h3>
              <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
                Keep tracking your moods and symptoms to unlock personalized insights
              </p>
            </div>
          )}
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default InsightsPage;