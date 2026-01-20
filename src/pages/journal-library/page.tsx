import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../../components/feature/TopHeader';
import BottomNavigation from '../../components/feature/BottomNavigation';

interface JournalEntry {
  id: string;
  date: string;
  mood?: {
    emoji: string;
    name: string;
  };
  title: string;
  preview: string;
  tags: string[];
  photoCount: number;
  privacy: 'private' | 'shared' | 'doctor';
  isPinned?: boolean;
}

const JournalLibraryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'edited'>('newest');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const allTags = ['Symptoms', 'Emotions', 'Milestones', 'Gratitude', 'Treatment', 'Family', 'Work', 'Reflections', 'Progress', 'Setbacks'];
  const allMoods = ['😊 Happy', '🙏 Grateful', '🌱 Hopeful', '😐 Neutral', '😟 Worried', '😰 Anxious', '😢 Sad', '😤 Frustrated', '😡 Angry', '😓 Overwhelmed'];

  const entries: JournalEntry[] = [
    {
      id: '1',
      date: 'December 19, 2024',
      mood: { emoji: '😰', name: 'Anxious' },
      title: 'Feeling Overwhelmed About Upcoming Appointment',
      preview: "Today has been particularly challenging. I've been feeling anxious about my upcoming doctor's appointment next week. The uncertainty of what they might find...",
      tags: ['Emotions', 'Treatment', 'Reflections'],
      photoCount: 2,
      privacy: 'private',
      isPinned: true
    },
    {
      id: '2',
      date: 'December 17, 2024',
      mood: { emoji: '🙏', name: 'Grateful' },
      title: 'Grateful for My Support System',
      preview: "Had a wonderful conversation with Sarah today. She really knows how to lift my spirits when I'm feeling down. I'm so grateful to have friends who understand...",
      tags: ['Gratitude', 'Family', 'Progress'],
      photoCount: 0,
      privacy: 'private'
    },
    {
      id: '3',
      date: 'December 15, 2024',
      mood: { emoji: '😢', name: 'Sad' },
      title: 'Difficult Day',
      preview: 'The pain was worse today. Had to cancel plans with friends again. Feeling isolated and frustrated with my body. Sometimes it feels like this will never get better...',
      tags: ['Symptoms', 'Emotions', 'Setbacks'],
      photoCount: 1,
      privacy: 'doctor'
    },
    {
      id: '4',
      date: 'December 12, 2024',
      mood: { emoji: '💪', name: 'Hopeful' },
      title: 'Small Victories',
      preview: 'Managed to go for a short walk today without too much discomfort. These small victories mean so much. Celebrating the progress, no matter how small...',
      tags: ['Progress', 'Milestones', 'Reflections'],
      photoCount: 3,
      privacy: 'private'
    },
    {
      id: '5',
      date: 'December 10, 2024',
      title: 'Untitled Entry',
      preview: 'Just needed to write today. No particular reason, just processing my thoughts and feelings. Sometimes writing helps me make sense of everything...',
      tags: ['Reflections'],
      photoCount: 0,
      privacy: 'private'
    }
  ];

  const handleEntryClick = (id: string) => {
    navigate(`/journal-entry-detail/${id}`);
  };

  const handleDeleteEntry = (id: string) => {
    setShowDeleteConfirm(null);
    alert('Entry deleted');
  };

  const filteredEntries = entries.filter(entry => {
    if (searchQuery && !entry.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !entry.preview.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedTags.length > 0 && !selectedTags.some(tag => entry.tags.includes(tag))) {
      return false;
    }
    if (selectedMoods.length > 0 && entry.mood && !selectedMoods.includes(`${entry.mood.emoji} ${entry.mood.name}`)) {
      return false;
    }
    return true;
  });

  const sortedEntries = [...filteredEntries].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    
    if (sortBy === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else if (sortBy === 'oldest') {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHeader />

      <div className="pt-16 pb-20 px-4 max-w-4xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/mytracker')}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-3 cursor-pointer"
          >
            <i className="ri-arrow-left-line"></i>
            Back to MyTracker
          </button>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <i className="ri-book-open-line text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Journal Library</h1>
                <p className="text-sm text-gray-600">{entries.length} entries</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/journal-entry')}
              className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap flex items-center gap-2"
            >
              <i className="ri-add-line"></i>
              New Entry
            </button>
          </div>

          {/* Stats Banner */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl p-5 mb-6 text-white shadow-lg">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl font-bold mb-1">28</p>
                <p className="text-xs text-white/80">Total Entries</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold mb-1">12</p>
                <p className="text-xs text-white/80">Day Streak</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold mb-1">Sun</p>
                <p className="text-xs text-white/80">Most Active</p>
              </div>
            </div>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search entries..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <button
              onClick={() => setShowFilterModal(true)}
              className="flex items-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer whitespace-nowrap"
            >
              <i className="ri-filter-3-line"></i>
              {(selectedTags.length > 0 || selectedMoods.length > 0) && (
                <span className="px-2 py-0.5 bg-pink-500 text-white rounded-full text-xs">
                  {selectedTags.length + selectedMoods.length}
                </span>
              )}
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-pink-100 text-pink-600' : 'bg-white text-gray-600'}`}
              >
                <i className="ri-list-check"></i>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-pink-100 text-pink-600' : 'bg-white text-gray-600'}`}
              >
                <i className="ri-grid-line"></i>
              </button>
            </div>
            <p className="text-sm text-gray-600">{sortedEntries.length} entries found</p>
          </div>
        </div>

        {/* Entry List/Grid */}
        {sortedEntries.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <i className="ri-book-open-line text-4xl text-gray-400"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchQuery || selectedTags.length > 0 || selectedMoods.length > 0
                ? 'No entries found'
                : 'Your journal is your safe space'}
            </h3>
            <p className="text-sm text-gray-600 mb-6 max-w-md mx-auto">
              {searchQuery || selectedTags.length > 0 || selectedMoods.length > 0
                ? 'Try adjusting your search or filters'
                : 'Your journal is your safe space to reflect, process emotions, and track your journey.'}
            </p>
            <button
              onClick={() => navigate('/journal-entry')}
              className="px-6 py-3 bg-pink-500 text-white rounded-xl font-medium hover:bg-pink-600 cursor-pointer whitespace-nowrap"
            >
              Write Your First Entry
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}>
            {sortedEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer relative"
                onClick={() => handleEntryClick(entry.id)}
              >
                {entry.isPinned && (
                  <div className="absolute top-4 right-4">
                    <i className="ri-pushpin-fill text-pink-500"></i>
                  </div>
                )}

                <p className="text-xs text-gray-500 mb-2">{entry.date}</p>

                {entry.mood && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{entry.mood.emoji}</span>
                    <span className="text-sm font-medium text-gray-700">{entry.mood.name}</span>
                  </div>
                )}

                <h3 className="text-lg font-bold text-gray-900 mb-2">{entry.title}</h3>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{entry.preview}</p>

                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  {entry.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {entry.tags.length > 3 && (
                    <span className="text-xs text-gray-500">+{entry.tags.length - 3} more</span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    {entry.photoCount > 0 && (
                      <span className="flex items-center gap-1">
                        <i className="ri-image-line"></i>
                        {entry.photoCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <i
                      className={`${
                        entry.privacy === 'private'
                          ? 'ri-lock-line'
                          : entry.privacy === 'doctor'
                          ? 'ri-stethoscope-line'
                          : 'ri-group-line'
                      } text-gray-400`}
                    ></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <div className="bg-white rounded-t-3xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <i className="ri-close-line text-xl text-gray-700"></i>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Date Range */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Date Range</h3>
                <div className="space-y-2">
                  {['all', 'today', 'week', 'month', 'year'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setSelectedDateRange(range)}
                      className={`w-full px-4 py-2 rounded-lg text-left text-sm ${
                        selectedDateRange === range
                          ? 'bg-pink-50 text-pink-700 font-medium'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {range === 'all' && 'All Time'}
                      {range === 'today' && 'Today'}
                      {range === 'week' && 'This Week'}
                      {range === 'month' && 'This Month'}
                      {range === 'year' && 'This Year'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        if (selectedTags.includes(tag)) {
                          setSelectedTags(selectedTags.filter(t => t !== tag));
                        } else {
                          setSelectedTags([...selectedTags, tag]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                        selectedTags.includes(tag)
                          ? 'bg-pink-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Moods */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Moods</h3>
                <div className="flex flex-wrap gap-2">
                  {allMoods.map((mood) => (
                    <button
                      key={mood}
                      onClick={() => {
                        if (selectedMoods.includes(mood)) {
                          setSelectedMoods(selectedMoods.filter(m => m !== mood));
                        } else {
                          setSelectedMoods([...selectedMoods, mood]);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                        selectedMoods.includes(mood)
                          ? 'bg-pink-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort By */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Sort By</h3>
                <div className="space-y-2">
                  {[
                    { value: 'newest', label: 'Newest First' },
                    { value: 'oldest', label: 'Oldest First' },
                    { value: 'edited', label: 'Most Recently Edited' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value as any)}
                      className={`w-full px-4 py-2 rounded-lg text-left text-sm ${
                        sortBy === option.value
                          ? 'bg-pink-50 text-pink-700 font-medium'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setSelectedTags([]);
                    setSelectedMoods([]);
                    setSelectedDateRange('all');
                    setSortBy('newest');
                  }}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="flex-1 px-4 py-3 bg-pink-500 text-white rounded-lg font-medium hover:bg-pink-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Entry?</h3>
            <p className="text-sm text-gray-600 mb-6">
              This action cannot be undone. Your entry will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteEntry(showDeleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
    </div>
  );
};

export default JournalLibraryPage;
