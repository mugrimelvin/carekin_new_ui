import { useState } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface GroundingExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const exercises = [
  {
    id: 1,
    title: '5-4-3-2-1 Technique',
    description: 'Use your senses to ground yourself in the present moment',
    icon: 'ri-eye-line',
    color: 'bg-blue-50 text-blue-600',
    steps: [
      { sense: '5 things you can SEE', icon: 'ri-eye-line', example: 'Look around and name 5 things you can see' },
      { sense: '4 things you can TOUCH', icon: 'ri-hand-heart-line', example: 'Notice 4 things you can physically feel' },
      { sense: '3 things you can HEAR', icon: 'ri-volume-up-line', example: 'Listen for 3 sounds around you' },
      { sense: '2 things you can SMELL', icon: 'ri-contrast-drop-line', example: 'Identify 2 scents in your environment' },
      { sense: '1 thing you can TASTE', icon: 'ri-cake-3-line', example: 'Notice 1 taste in your mouth' },
    ],
  },
  {
    id: 2,
    title: 'Body Awareness',
    description: 'Connect with your physical presence',
    icon: 'ri-body-scan-line',
    color: 'bg-green-50 text-green-600',
    steps: [
      { sense: 'Feel your feet', icon: 'ri-footprint-line', example: 'Notice your feet touching the ground' },
      { sense: 'Straighten your posture', icon: 'ri-user-line', example: 'Sit or stand up straight' },
      { sense: 'Take deep breaths', icon: 'ri-lungs-line', example: 'Breathe slowly and deeply 5 times' },
      { sense: 'Clench and release', icon: 'ri-hand-heart-line', example: 'Tense and relax your muscles' },
      { sense: 'Feel your heartbeat', icon: 'ri-heart-pulse-line', example: 'Place hand on chest, feel your heart' },
    ],
  },
  {
    id: 3,
    title: 'Mental Grounding',
    description: 'Use your mind to stay present',
    icon: 'ri-brain-line',
    color: 'bg-purple-50 text-purple-600',
    steps: [
      { sense: 'Name 5 colors', icon: 'ri-palette-line', example: 'Look around and name 5 different colors' },
      { sense: 'Count backwards', icon: 'ri-calculator-line', example: 'Count backwards from 100 by 7s' },
      { sense: 'Recite something', icon: 'ri-chat-quote-line', example: 'Say the alphabet or a poem' },
      { sense: 'Describe your day', icon: 'ri-calendar-line', example: 'Describe your day in detail' },
      { sense: 'Plan tomorrow', icon: 'ri-todo-line', example: 'Think about 3 things you\'ll do tomorrow' },
    ],
  },
];

const GroundingExerciseModal = ({ isOpen, onClose }: GroundingExerciseModalProps) => {
  const [selectedExercise, setSelectedExercise] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleSelectExercise = (id: number) => {
    setSelectedExercise(id);
    setCurrentStep(0);
    setCompletedSteps([]);
  };

  const handleCompleteStep = () => {
    const exercise = exercises.find(e => e.id === selectedExercise);
    if (!exercise) return;

    setCompletedSteps([...completedSteps, currentStep]);

    if (currentStep < exercise.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps([]);
  };

  const selectedExerciseData = exercises.find(e => e.id === selectedExercise);
  const isComplete = selectedExerciseData && completedSteps.length === selectedExerciseData.steps.length;

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} title="Grounding Exercise">
      <div className="p-6">
        {selectedExercise === null ? (
          <div className="space-y-4">
            <div className="bg-yellow-50 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-yellow-100 rounded-full flex-shrink-0">
                  <i className="ri-lightbulb-line text-yellow-600 text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-1">What is grounding?</h4>
                  <p className="text-sm text-gray-700">
                    Grounding techniques help you stay present and connected to the moment, reducing anxiety and overwhelming feelings.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Choose a grounding technique to practice:
            </p>

            {exercises.map((exercise) => (
              <button
                key={exercise.id}
                onClick={() => handleSelectExercise(exercise.id)}
                className="w-full bg-white border border-gray-200 rounded-lg p-4 hover:border-pink-300 hover:shadow-md transition-all text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-full ${exercise.color}`}>
                    <i className={`${exercise.icon} text-2xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{exercise.title}</h4>
                    <p className="text-sm text-gray-600">{exercise.description}</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-xl text-gray-400"></i>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            {!isComplete ? (
              <>
                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{completedSteps.length} / {selectedExerciseData?.steps.length}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-pink-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(completedSteps.length / (selectedExerciseData?.steps.length || 1)) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Current Step */}
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 flex items-center justify-center bg-white rounded-full shadow-md">
                      <i className={`${selectedExerciseData?.steps[currentStep].icon} text-3xl text-pink-500`}></i>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                    {selectedExerciseData?.steps[currentStep].sense}
                  </h3>
                  <p className="text-gray-600 text-center">
                    {selectedExerciseData?.steps[currentStep].example}
                  </p>
                </div>

                {/* Steps List */}
                <div className="space-y-2 mb-6">
                  {selectedExerciseData?.steps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                        completedSteps.includes(index)
                          ? 'bg-green-50 border border-green-200'
                          : index === currentStep
                          ? 'bg-pink-50 border border-pink-200'
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className={`w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 ${
                        completedSteps.includes(index)
                          ? 'bg-green-500'
                          : index === currentStep
                          ? 'bg-pink-500'
                          : 'bg-gray-300'
                      }`}>
                        {completedSteps.includes(index) ? (
                          <i className="ri-check-line text-white"></i>
                        ) : (
                          <span className="text-white text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={`text-sm ${
                        completedSteps.includes(index) || index === currentStep
                          ? 'text-gray-900 font-medium'
                          : 'text-gray-600'
                      }`}>
                        {step.sense}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleCompleteStep}
                    className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors whitespace-nowrap"
                  >
                    {currentStep === (selectedExerciseData?.steps.length || 0) - 1 ? 'Complete' : 'Next Step'}
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors whitespace-nowrap"
                  >
                    Reset
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-20 h-20 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                  <i className="ri-checkbox-circle-fill text-green-500 text-4xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Exercise Complete!</h3>
                <p className="text-gray-600 mb-6">
                  Great job! You've completed the {selectedExerciseData?.title}.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors whitespace-nowrap"
                  >
                    Practice Again
                  </button>
                  <button
                    onClick={() => setSelectedExercise(null)}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors whitespace-nowrap"
                  >
                    Try Another
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </CustomModal>
  );
};

export default GroundingExerciseModal;
