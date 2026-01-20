import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';
import InsightCard from '../../components/feature/InsightCard';

export default function WeeklyDigestPage() {
  const navigate = useNavigate();

  const topInsights = [
    {
      id: '1',
      type: 'pattern' as const,
      title: 'Sunday Evening Anxiety Pattern',
      description: 'You tend to feel anxious on Sunday evenings (70% of Sundays over the past month). This is common and often related to anticipating the week ahead.'
    },
    {
      id: '2',
      type: 'behavioral' as const,
      title: 'Exercise Boosts Your Mood',
      description: 'Your mood is 45% better on days you exercise (based on "Self-care activities" tags). Consider scheduling regular physical activity.'
    },
    {
      id: '3',
      type: 'achievement' as const,
      title: '7-Day Mood Tracking Streak!',
      description: "🎉 Amazing! You've logged your mood for 7 consecutive days. Users who maintain streaks report 40% better self-awareness."
    }
  ];

  const recommendations = [
    {
      id: '1',
      icon: '🧘',
      title: 'Try Morning Meditation',
      description: 'Based on your anxiety patterns, a 10-minute morning meditation could help set a calmer tone for your day.',
      action: 'Set Reminder'
    },
    {
      id: '2',
      icon: '📝',
      title: 'Journal Before Bed',
      description: 'You sleep better on days you journal. Make it part of your bedtime routine this week.',
      action: 'Create Habit'
    },
    {
      id: '3',
      icon: '👥',
      title: 'Connect with Support Group',
      description: 'Members who engage with support groups 2+ times per week report 35% better emotional wellbeing.',
      action: 'Join Group'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopHeader />

      <div className="pt-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="py-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl"></i>
              <span className="text-sm font-medium">Back to Home</span>
            </button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 flex items-center justify-center text-3xl">
                📊
              </div>
              <div>
                <h1 className="text-2xl font-bold text-black">Your Week Ahead</h1>
                <p className="text-sm text-gray-600">
                  January 13-19, 2025
                </p>
              </div>
            </div>
          </div>

          {/* Weekly Summary */}
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl border border-pink-200 p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">This Week's Summary</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF1493] mb-1">5</div>
                <div className="text-xs text-gray-600">Moods Logged</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF1493] mb-1">3</div>
                <div className="text-xs text-gray-600">Journal Entries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF1493] mb-1">85%</div>
                <div className="text-xs text-gray-600">Med Adherence</div>
              </div>
            </div>
          </div>

          {/* Top Insights */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-black mb-4">Top Insights from Last Week</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {topInsights.map(insight => (
                <InsightCard
                  key={insight.id}
                  type={insight.type}
                  title={insight.title}
                  description={insight.description}
                  onFeedback={(helpful) => console.log('Feedback:', helpful)}
                />
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-black mb-4">Recommendations for This Week</h2>
            <div className="space-y-3">
              {recommendations.map(rec => (
                <div
                  key={rec.id}
                  className="bg-white rounded-xl border border-gray-200 p-4 hover:border-[#FF1493] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 flex items-center justify-center text-3xl flex-shrink-0">
                      {rec.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-black mb-1">
                        {rec.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {rec.description}
                      </p>
                      <button
                        onClick={() => navigate('/settings')}
                        className="text-sm font-medium text-[#FF1493] hover:text-[#E01180] cursor-pointer whitespace-nowrap"
                      >
                        {rec.action} →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => navigate('/mytracker')}
              className="py-3 px-4 bg-[#FF1493] text-white text-sm font-medium rounded-lg hover:bg-[#E01180] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Full Dashboard
            </button>
            <button
              onClick={() => navigate('/insights')}
              className="py-3 px-4 bg-white text-[#FF1493] text-sm font-medium rounded-lg border border-[#FF1493] hover:bg-pink-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              All Insights
            </button>
          </div>

          {/* Footer Note */}
          <div className="bg-gray-100 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-600">
              💡 Weekly digests are sent every Monday morning. You can adjust this in{' '}
              <button
                onClick={() => navigate('/insights-settings')}
                className="text-[#FF1493] font-medium hover:underline cursor-pointer"
              >
                Insights Settings
              </button>
            </p>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}
