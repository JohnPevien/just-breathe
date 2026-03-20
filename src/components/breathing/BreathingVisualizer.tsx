import React from 'react';
import BoxAnimation from './BoxAnimation';
import CircleAnimation from './CircleAnimation';

interface BreathingVisualizerProps {
  shape: 'box' | 'circle';
  phase: 'Breathe In' | 'Hold In' | 'Breathe Out' | 'Hold Out';
  duration: number;
  currentCount: number;
}

const BreathingVisualizer: React.FC<BreathingVisualizerProps> = ({
  shape,
  phase,
  duration,
  currentCount,
}) => {
  return (
    <div className='flex flex-col items-center justify-center min-h-[400px] p-8'>
      <div className='mb-8 text-center'>
        <h2 className='text-2xl font-semibold text-gray-800 mb-4'>{phase}</h2>
        <div className='text-6xl font-bold text-blue-600 mb-2'>
          {currentCount}
        </div>
        <div className='text-sm text-gray-500'>
          {currentCount === 1 ? 'second' : 'seconds'} remaining
        </div>
      </div>

      <div className='flex items-center justify-center'>
        {shape === 'box' ? (
          <BoxAnimation phase={phase} duration={duration} />
        ) : (
          <CircleAnimation phase={phase} duration={duration} />
        )}
      </div>
    </div>
  );
};

export default BreathingVisualizer;
