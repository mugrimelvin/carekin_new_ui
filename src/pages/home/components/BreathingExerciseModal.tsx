import { useState, useEffect } from 'react';
import CustomModal from '../../../components/base/CustomModal';

interface BreathingExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BreathingExerciseModal = ({ isOpen, onClose }: BreathingExerciseModalProps) => {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [totalCycles, setTotalCycles] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    if (!isActive || !isOpen) return;

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;
        
        // Move to next phase
        if (phase === 'inhale') {
          setPhase('hold');
          return 4;
        } else if (phase === 'hold') {
          setPhase('exhale');
          return 4;
        } else {
          setPhase('inhale');
          setTotalCycles((c) => c + 1);
          return 4;
        }
      });

      setTimeRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase, isOpen]);

  useEffect(() => {
    if (timeRemaining === 0 && isActive) {
      setIsActive(false);
    }
  }, [timeRemaining, isActive]);

  const handleStart = () => {
    setIsActive(true);
    setPhase('inhale');
    setCount(4);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase('inhale');
    setCount(4);
    setTotalCycles(0);
    setTimeRemaining(300);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'bg-blue-500';
      case 'hold': return 'bg-yellow-500';
      case 'exhale': return 'bg-green-500';
    }
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
    }
  };

  return (
    <CustomModal isOpen={isOpen} onClose={onClose} title="5-Minute Breathing Exercise">
      <div className="p-6">
        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className="text-4xl font-bold text-gray-900 mb-2">
            {formatTime(timeRemaining)}
          </div>
          <div className="text-sm text-gray-600">
            {totalCycles} cycles completed
          </div>
        </div>

        {/* Breathing Circle */}
        <div className="flex justify-center items-center mb-8">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div 
              className={`absolute inset-0 rounded-full ${getPhaseColor()} transition-all duration-1000 ${
                isActive && phase === 'inhale' ? 'scale-100' : 
                isActive && phase === 'exhale' ? 'scale-50' : 
                'scale-75'
              } opacity-30`}
            />
            <div className="relative z-10 text-center">
              <div className="text-6xl font-bold text-gray-900 mb-2">
                {count}
              </div>
              <div className="text-xl font-medium text-gray-700">
                {getPhaseText()}
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-sm text-gray-900 mb-2">How it works:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Breathe in slowly for 4 seconds</li>
            <li>• Hold your breath for 4 seconds</li>
            <li>• Breathe out slowly for 4 seconds</li>
            <li>• Repeat for 5 minutes</li>
          </ul>
        </div>

        {/* Control Buttons */}
        <div className="flex gap-3">
          {!isActive ? (
            <button
              onClick={handleStart}
              className="flex-1 bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors whitespace-nowrap"
            >
              {totalCycles > 0 ? 'Resume' : 'Start Exercise'}
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex-1 bg-yellow-500 text-white py-3 rounded-lg font-medium hover:bg-yellow-600 transition-colors whitespace-nowrap"
            >
              Pause
            </button>
          )}
          <button
            onClick={handleReset}
            className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors whitespace-nowrap"
          >
            Reset
          </button>
        </div>

        {timeRemaining === 0 && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <i className="ri-checkbox-circle-fill text-green-500 text-2xl mb-2"></i>
            <p className="text-green-800 font-medium">Great job! You've completed the exercise.</p>
          </div>
        )}
      </div>
    </CustomModal>
  );
};

export default BreathingExerciseModal;
