
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';

export default function InsightsSettingsPage() {
  const navigate = useNavigate();
  
  const [settings, setSettings] = useState({
    showMoodPatterns: true,
    showHealthCorrelations: true,
    showPredictiveForecasts: true,
    showContentRecommendations: true,
    showGoalSuggestions: true,
    includeCommunityComparisons: true,
    sendWeeklyDigest: true,
    feedFrequency: 'moderate' as 'often' | 'moderate' | 'rarely',
    urgentNotifications: true,
    contributeData: true,
    analyzeJournals: true
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleFrequencyChange = (frequency: 'often' | 'moderate' | 'rarely') => {
    setSettings(prev => ({
      ...prev,
      feedFrequency: frequency
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopHeader />

      <div className="pt-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="py-6">
            <button
              onClick={() => navigate('/settings')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 cursor-pointer"
            >
              <i className="ri-arrow-left-line text-xl"></i>
              <span className="text-sm font-medium">Back to Settings</span>
            </button>
            <h1 className="text-2xl font-bold text-black">Insights & Recommendations</h1>
            <p className="text-sm text-gray-600 mt-1">
              Customize your personalized insights experience
            </p>
          </div>

          {/* Toggle Options */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-black">Insight Types</h2>
              <p className="text-xs text-gray-600 mt-1">Choose which insights you want to see</p>
            </div>

            <div className="divide-y divide-gray-100">
              <ToggleItem
                label="Show mood pattern insights"
                checked={settings.showMoodPatterns}
                onChange={() => handleToggle('showMoodPatterns')}
              />
              <ToggleItem
                label="Show health correlations"
                checked={settings.showHealthCorrelations}
                onChange={() => handleToggle('showHealthCorrelations')}
              />
              <ToggleItem
                label="Show predictive forecasts"
                checked={settings.showPredictiveForecasts}
                onChange={() => handleToggle('showPredictiveForecasts')}
              />
              <ToggleItem
                label="Show content recommendations"
                checked={settings.showContentRecommendations}
                onChange={() => handleToggle('showContentRecommendations')}
              />
              <ToggleItem
                label="Show goal suggestions"
                checked={settings.showGoalSuggestions}
                onChange={() => handleToggle('showGoalSuggestions')}
              />
              <ToggleItem
                label="Include community comparisons"
                checked={settings.includeCommunityComparisons}
                onChange={() => handleToggle('includeCommunityComparisons')}
              />
              <ToggleItem
                label="Send weekly insight digest"
                checked={settings.sendWeeklyDigest}
                onChange={() => handleToggle('sendWeeklyDigest')}
              />
            </div>
          </div>

          {/* Frequency Settings */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-black">Frequency Settings</h2>
              <p className="text-xs text-gray-600 mt-1">Control how often you see insights</p>
            </div>

            <div className="p-4">
              <label className="text-sm font-medium text-gray-900 mb-3 block">
                Insight card frequency in feed
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => handleFrequencyChange('often')}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    settings.feedFrequency === 'often'
                      ? 'bg-[#FF1493] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Often
                </button>
                <button
                  onClick={() => handleFrequencyChange('moderate')}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    settings.feedFrequency === 'moderate'
                      ? 'bg-[#FF1493] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Moderate
                </button>
                <button
                  onClick={() => handleFrequencyChange('rarely')}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    settings.feedFrequency === 'rarely'
                      ? 'bg-[#FF1493] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Rarely
                </button>
              </div>
            </div>

            <div className="px-4 pb-4">
              <ToggleItem
                label="Push notification for urgent insights"
                checked={settings.urgentNotifications}
                onChange={() => handleToggle('urgentNotifications')}
              />
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-black">Privacy Settings</h2>
              <p className="text-xs text-gray-600 mt-1">Control how your data is used</p>
            </div>

            <div className="divide-y divide-gray-100">
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-900 block mb-1">
                      Contribute my anonymized data to community insights
                    </label>
                    <p className="text-xs text-gray-600">
                      Help improve insights for the entire CareKin community. Your data is fully anonymized.
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggle('contributeData')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      settings.contributeData ? 'bg-[#FF1493]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.contributeData ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <label className="text-sm font-medium text-gray-900 block mb-1">
                      Allow AI to analyze my journal entries for insights
                    </label>
                    <p className="text-xs text-gray-600">
                      Get personalized insights based on your journal content. Your privacy is protected.
                    </p>
                  </div>
                  <button
                    onClick={() => handleToggle('analyzeJournals')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      settings.analyzeJournals ? 'bg-[#FF1493]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.analyzeJournals ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex gap-3">
              <div className="w-5 h-5 flex items-center justify-center text-blue-600">
                <i className="ri-information-line text-lg"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-blue-900 mb-1">
                  About Personalized Insights
                </h3>
                <p className="text-xs text-blue-800 leading-relaxed">
                  Our AI analyzes your mood patterns, health data, and behaviors to provide personalized recommendations. All insights are based on your individual data and anonymized community trends. You can provide feedback on each insight to help improve future recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}

interface ToggleItemProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

function ToggleItem({ label, checked, onChange }: ToggleItemProps) {
  return (
    <div className="flex items-center justify-between p-4">
      <label className="text-sm font-medium text-gray-900 cursor-pointer" onClick={onChange}>
        {label}
      </label>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
          checked ? 'bg-[#FF1493]' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
