import React from 'react';

interface CircleAnimationProps {
  phase: 'Breathe In' | 'Hold In' | 'Breathe Out' | 'Hold Out';
  duration: number;
}

const CIRCLE_MIN_SIZE = 80;
const CIRCLE_MAX_SIZE = 200;

const CircleAnimation: React.FC<CircleAnimationProps> = ({
  phase,
  duration,
}) => {
  const getCircleSize = () => {
    switch (phase) {
      case 'Breathe In':
        return CIRCLE_MAX_SIZE;
      case 'Hold In':
        return CIRCLE_MAX_SIZE;
      case 'Breathe Out':
        return CIRCLE_MIN_SIZE;
      case 'Hold Out':
        return CIRCLE_MIN_SIZE;
      default:
        return CIRCLE_MIN_SIZE;
    }
  };

  const getTransitionDuration = () => {
    return phase === 'Breathe In' || phase === 'Breathe Out'
      ? `${duration}s`
      : '0s';
  };

  const circleStyles = {
    width: `${getCircleSize()}px`,
    height: `${getCircleSize()}px`,
    borderRadius: '50%',
    backgroundColor: '#3B82F6',
    transition: `all ${getTransitionDuration()} ease-in-out`,
    opacity: 0.7,
    border: '3px solid #1E40AF',
  };

  return (
    <div className='flex items-center justify-center'>
      <div style={circleStyles} />
    </div>
  );
};

export default CircleAnimation;
