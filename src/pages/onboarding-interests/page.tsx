import { useState } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Interest {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

const initialInterests: Interest[] = [
  {
    id: '1',
    title: 'Connect with Others',
    description: 'Meet people on similar journeys and share experiences',
    icon: 'ri-group-line',
    color: 'from-pink-400 to-pink-500',
  },
  {
    id: '2',
    title: 'Join Support Groups',
    description: 'Find safe spaces for meaningful conversations',
    icon: 'ri-team-line',
    color: 'from-purple-400 to-purple-500',
  },
  {
    id: '3',
    title: 'Find Specialists',
    description: 'Connect with therapists and healthcare professionals',
    icon: 'ri-stethoscope-line',
    color: 'from-teal-400 to-teal-500',
  },
  {
    id: '4',
    title: 'Learn Wellness Tips',
    description: 'Discover coping methods and self-care strategies',
    icon: 'ri-lightbulb-line',
    color: 'from-amber-400 to-amber-500',
  },
  {
    id: '5',
    title: 'Find Your Strength',
    description: 'Draw inspiration from a supportive community',
    icon: 'ri-heart-pulse-line',
    color: 'from-rose-400 to-rose-500',
  },
  {
    id: '6',
    title: 'Track Your Progress',
    description: 'Monitor your health journey and celebrate milestones',
    icon: 'ri-line-chart-line',
    color: 'from-indigo-400 to-indigo-500',
  },
];

function SortableInterestCard({ interest, index }: { interest: Interest; index: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: interest.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-200 cursor-grab active:cursor-grabbing border-2 border-gray-100"
    >
      <div className="flex items-start gap-4">
        {/* Priority Number */}
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center">
          <span className="text-lg font-bold text-pink-600">{index + 1}</span>
        </div>

        {/* Icon */}
        <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${interest.color} rounded-xl flex items-center justify-center shadow-md`}>
          <i className={`${interest.icon} text-2xl text-white`}></i>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 mb-1">{interest.title}</h3>
          <p className="text-sm text-gray-600">{interest.description}</p>
        </div>

        {/* Drag Handle */}
        <div className="flex-shrink-0 text-gray-400">
          <i className="ri-draggable text-xl"></i>
        </div>
      </div>
    </div>
  );
}

export default function OnboardingInterestsPage() {
  const [interests, setInterests] = useState(initialInterests);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setInterests((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleContinue = () => {
    // Save interests priority and navigate to home
    console.log('Interests priority:', interests.map(i => i.title));
    window.REACT_APP_NAVIGATE('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <img 
            src="https://readdy.ai/api/search-image?query=modern%20healthcare%20logo%20design%20blue%20pink%20gradient%20heart%20pulse%20medical%20care%20community%20support%20minimalist&width=128&height=128&seq=carekin-logo&orientation=squarish"
            alt="CareKin"
            className="w-16 h-16 mx-auto mb-4 rounded-2xl shadow-lg"
          />
          <h1 className="text-3xl font-bold text-gray-900 mb-3">What Matters Most to You?</h1>
          <p className="text-gray-600 text-sm max-w-md mx-auto">
            Drag and arrange these cards to prioritize what you're looking for. Your top interests will help us personalize your experience.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
          <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
          <div className="w-8 h-2 bg-pink-500 rounded-full"></div>
        </div>

        {/* Sortable Interest Cards */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={interests.map(i => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3 mb-8">
              {interests.map((interest, index) => (
                <SortableInterestCard
                  key={interest.id}
                  interest={interest}
                  index={index}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {/* Instruction */}
        <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
              <i className="ri-information-line text-lg text-pink-600"></i>
            </div>
            <p className="text-sm text-gray-700">
              <span className="font-semibold text-pink-600">Tip:</span> Place your highest priority at the top. We'll curate your feed based on your preferences.
            </p>
          </div>
        </div>

        {/* Continue Button - FIXED AT BOTTOM */}
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-200">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-3.5 rounded-xl font-semibold hover:from-pink-500 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Continue to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
