import React from 'react';

interface ControlsProps {
  duration: number;
  shape: 'box' | 'circle';
  onDurationChange: (duration: number) => void;
  onShapeChange: (shape: 'box' | 'circle') => void;
}

const Controls: React.FC<ControlsProps> = ({
  duration,
  shape,
  onDurationChange,
  onShapeChange,
}) => {
  const handleDurationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value);
    if (!isNaN(value) && value > 0) {
      onDurationChange(value);
    }
  };

  return (
    <div className='flex flex-col items-center space-y-4 p-6 bg-white rounded-lg shadow-sm'>
      <div className='flex flex-col items-center space-y-2'>
        <label htmlFor='duration' className='text-sm font-medium text-gray-700'>
          Duration (seconds)
        </label>
        <input
          id='duration'
          type='number'
          value={duration}
          onChange={handleDurationChange}
          min='1'
          max='30'
          className='w-20 px-3 py-2 border border-gray-300 rounded-md text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        />
      </div>

      <div className='flex space-x-4'>
        <button
          onClick={() => onShapeChange('box')}
          className={`px-4 py-2 rounded-md transition-colors ${
            shape === 'box'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Box
        </button>
        <button
          onClick={() => onShapeChange('circle')}
          className={`px-4 py-2 rounded-md transition-colors ${
            shape === 'circle'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Circle
        </button>
      </div>
    </div>
  );
};

export default Controls;
