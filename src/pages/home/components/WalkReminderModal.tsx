import { useState } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface WalkReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const walkSuggestions = [
  {
    id: 1,
    title: 'Quick 5-Minute Walk',
    duration: '5 min',
    description: 'A brief walk around your space',
    icon: 'ri-walk-line',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 2,
    title: 'Neighborhood Stroll',
    duration: '15 min',
    description: 'Explore your neighborhood',
    icon: 'ri-map-pin-line',
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 3,
    title: 'Nature Walk',
    duration: '30 min',
    description: 'Visit a nearby park or trail',
    icon: 'ri-leaf-line',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 4,
    title: 'Mindful Walking',
    duration: '10 min',
    description: 'Focus on each step and breath',
    icon: 'ri-footprint-line',
    color: 'bg-purple-50 text-purple-600',
  },
];

const WalkReminderModal = ({ isOpen, onClose }: WalkReminderModalProps) => {
  const [selectedWalk, setSelectedWalk] = useState<number | null>(null);
  const [reminderSet, setReminderSet] = useState(false);

  const handleSelectWalk = (id: number) => {
    setSelectedWalk(id);
  };

  const handleSetReminder = () => {
    setReminderSet(true);
    setTimeout(() => {
      onClose();
      setReminderSet(false);
      setSelectedWalk(null);
    }, 2000);
  };

  const handleStartNow = () => {
    // In a real app, this would start a walk tracking feature
    onClose();
    setSelectedWalk(null);
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} title="Go for a Short Walk">
      <div className="p-6">
        {!reminderSet ? (
          <>
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
                  <i className="ri-lightbulb-line text-blue-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-1">Why walking helps:</h4>
                  <p className="text-sm text-gray-700">
                    A short walk can reduce stress, improve mood, boost energy, and help clear your mind.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Choose a walk duration that works for you:
            </p>

            <div className="space-y-3 mb-6">
              {walkSuggestions.map((walk) => (
                <button
                  key={walk.id}
                  onClick={() => handleSelectWalk(walk.id)}
                  className={`w-full border-2 rounded-lg p-4 text-left transition-all ${
                    selectedWalk === walk.id
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200 bg-white hover:border-pink-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-full ${walk.color}`}>
                      <i className={`${walk.icon} text-2xl`}></i>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-gray-900">{walk.title}</h4>
                        <span className="text-xs text-pink-500 font-medium bg-pink-100 px-2 py-1 rounded whitespace-nowrap">
                          {walk.duration}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{walk.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {selectedWalk && (
              <div className="space-y-3">
                <button
                  onClick={handleStartNow}
                  className="w-full bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors whitespace-nowrap"
                >
                  Start Walking Now
                </button>
                <button
                  onClick={handleSetReminder}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
                >
                  Remind Me Later
                </button>
              </div>
            )}

            <div className="mt-6 bg-yellow-50 rounded-lg p-4">
              <h4 className="font-semibold text-sm text-gray-900 mb-2">Walking Tips:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Wear comfortable shoes</li>
                <li>• Stay hydrated</li>
                <li>• Walk at a comfortable pace</li>
                <li>• Notice your surroundings</li>
              </ul>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
              <i className="ri-checkbox-circle-fill text-green-500 text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Reminder Set!</h3>
            <p className="text-gray-600">
              We'll remind you to take your walk later.
            </p>
          </div>
        )}
      </div>
    </CustomModal>
  );
};

export default WalkReminderModal;
