import React, { useState } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface LinkTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLink: (trackerIds: string[]) => void;
  trackerType: 'mood' | 'journal' | 'symptom';
}

const LinkTrackerModal: React.FC<LinkTrackerModalProps> = ({
  isOpen,
  onClose,
  onLink,
  trackerType
}) => {
  const [selectedTrackers, setSelectedTrackers] = useState<string[]>([]);

  // Mock data - replace with actual data
  const trackers = {
    mood: [
      { id: 'm1', date: 'Dec 22, 2024', emoji: '😊', mood: 'Happy', intensity: 4 },
      { id: 'm2', date: 'Dec 21, 2024', emoji: '😰', mood: 'Anxious', intensity: 3 },
      { id: 'm3', date: 'Dec 20, 2024', emoji: '🙏', mood: 'Grateful', intensity: 5 }
    ],
    journal: [
      { id: 'j1', date: 'Dec 22, 2024', title: 'Feeling hopeful today', preview: 'Today was a good day...' },
      { id: 'j2', date: 'Dec 21, 2024', title: 'Treatment reflections', preview: 'Thinking about my journey...' },
      { id: 'j3', date: 'Dec 20, 2024', title: 'Grateful for support', preview: 'So thankful for my family...' }
    ],
    symptom: [
      { id: 's1', date: 'Dec 22, 2024', symptom: 'Headache', intensity: 7 },
      { id: 's2', date: 'Dec 21, 2024', symptom: 'Fatigue', intensity: 6 },
      { id: 's3', date: 'Dec 20, 2024', symptom: 'Nausea', intensity: 5 }
    ]
  };

  const data = trackers[trackerType];

  const toggleTracker = (id: string) => {
    if (selectedTrackers.includes(id)) {
      setSelectedTrackers(selectedTrackers.filter(t => t !== id));
    } else {
      setSelectedTrackers([...selectedTrackers, id]);
    }
  };

  const handleLink = () => {
    onLink(selectedTrackers);
    setSelectedTrackers([]);
    onClose();
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} maxWidth="md">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Link {trackerType === 'mood' ? 'Mood' : trackerType === 'journal' ? 'Journal' : 'Symptom'} Entries
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Select entries to link to this appointment
        </p>

        <div className="space-y-2 max-h-96 overflow-y-auto mb-6">
          {data.map((item: any) => (
            <div
              key={item.id}
              onClick={() => toggleTracker(item.id)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                selectedTrackers.includes(item.id)
                  ? 'border-pink-500 bg-pink-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">{item.date}</p>
                  {trackerType === 'mood' && (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{item.emoji}</span>
                      <span className="text-sm font-semibold text-gray-900">{item.mood}</span>
                      <span className="text-xs text-gray-500">Intensity: {item.intensity}/5</span>
                    </div>
                  )}
                  {trackerType === 'journal' && (
                    <>
                      <p className="text-sm font-semibold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-xs text-gray-600">{item.preview}</p>
                    </>
                  )}
                  {trackerType === 'symptom' && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900">{item.symptom}</span>
                      <span className="text-sm font-bold text-orange-600">{item.intensity}/10</span>
                    </div>
                  )}
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ml-3 ${
                  selectedTrackers.includes(item.id)
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300'
                }`}>
                  {selectedTrackers.includes(item.id) && (
                    <i className="ri-check-line text-white text-sm"></i>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleLink}
            disabled={selectedTrackers.length === 0}
            className="flex-1 px-4 py-2.5 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Link {selectedTrackers.length > 0 ? `(${selectedTrackers.length})` : ''}
          </button>
        </div>
      </div>
    </CustomModal>
  );
};

export default LinkTrackerModal;
