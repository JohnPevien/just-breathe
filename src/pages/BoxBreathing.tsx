import { useState, useEffect } from 'react';
import { Controls, BreathingVisualizer } from '../components';

type BreathingPhase = 'Breathe In' | 'Hold In' | 'Breathe Out' | 'Hold Out';
type Shape = 'box' | 'circle';

const BREATHING_PHASES: BreathingPhase[] = [
  'Breathe In',
  'Hold In',
  'Breathe Out',
  'Hold Out',
];
const DEFAULT_DURATION = 4;

export default function BoxBreathing() {
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  const [shape, setShape] = useState<Shape>('box');
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentCount, setCurrentCount] = useState(DEFAULT_DURATION);

  const currentPhase = BREATHING_PHASES[currentPhaseIndex];

  // Main phase timer
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCurrentPhaseIndex(
        prevIndex => (prevIndex + 1) % BREATHING_PHASES.length
      );
      setCurrentCount(duration); // Reset count for new phase
    }, duration * 1000);

    return () => clearInterval(interval);
  }, [duration, isRunning]);

  // Countdown timer
  useEffect(() => {
    if (!isRunning || currentCount <= 0) return;

    const countdownTimer = setInterval(() => {
      setCurrentCount(prev => prev - 1);
    }, 1000);

    return () => clearInterval(countdownTimer);
  }, [isRunning, currentCount]);

  const handleDurationChange = (newDuration: number) => {
    if (newDuration > 0) {
      setDuration(newDuration);
      setCurrentCount(newDuration);
    }
  };

  const handleShapeChange = (newShape: Shape) => {
    setShape(newShape);
  };

  const toggleExercise = () => {
    if (!isRunning) {
      setCurrentCount(duration);
    }
    setIsRunning(!isRunning);
  };

  const resetExercise = () => {
    setCurrentPhaseIndex(0);
    setIsRunning(false);
    setCurrentCount(duration);
  };

  const stopAndReset = () => {
    setIsRunning(false);
    setCurrentPhaseIndex(0);
    setDuration(DEFAULT_DURATION);
    setShape('box');
    setCurrentCount(DEFAULT_DURATION);
  };

  return (
    <main className='flex-grow container mx-auto px-4 py-8'>
      <div className='max-w-4xl mx-auto'>
        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-gray-900 mb-4'>
            Box Breathing Exercise
          </h1>
          <p className='text-lg text-gray-600'>
            Follow the visual guide to practice mindful breathing
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          <div className='lg:col-span-2'>
            <BreathingVisualizer
              shape={shape}
              phase={currentPhase}
              duration={duration}
              currentCount={currentCount}
            />
          </div>

          <div className='flex flex-col space-y-6'>
            <Controls
              duration={duration}
              shape={shape}
              onDurationChange={handleDurationChange}
              onShapeChange={handleShapeChange}
            />

            <div className='flex flex-col space-y-3'>
              <button
                onClick={toggleExercise}
                className={`px-6 py-3 rounded-md font-medium transition-colors ${
                  isRunning
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {isRunning ? 'Pause' : 'Start'}
              </button>

              <button
                onClick={resetExercise}
                className='px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-md font-medium transition-colors'
              >
                Reset
              </button>

              <button
                onClick={stopAndReset}
                className='px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-md font-medium transition-colors border border-red-700'
              >
                Stop & Reset All
              </button>
            </div>

            <div className='bg-white p-4 rounded-lg shadow-sm'>
              <h3 className='font-medium text-gray-900 mb-2'>Instructions</h3>
              <ul className='text-sm text-gray-600 space-y-1'>
                <li>
                  • <strong>Breathe In:</strong> Inhale slowly
                </li>
                <li>
                  • <strong>Hold In:</strong> Hold your breath
                </li>
                <li>
                  • <strong>Breathe Out:</strong> Exhale slowly
                </li>
                <li>
                  • <strong>Hold Out:</strong> Pause before next cycle
                </li>
              </ul>

              <div className='mt-4 pt-3 border-t border-gray-200'>
                <h4 className='font-medium text-gray-900 mb-2 text-sm'>
                  Controls
                </h4>
                <ul className='text-xs text-gray-600 space-y-1'>
                  <li>
                    • <strong>Start/Pause:</strong> Begin or pause the exercise
                  </li>
                  <li>
                    • <strong>Reset:</strong> Return to first phase, keep
                    settings
                  </li>
                  <li>
                    • <strong>Stop & Reset All:</strong> Complete halt, restore
                    defaults
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
