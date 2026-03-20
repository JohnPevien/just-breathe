import React, { useEffect, useState } from 'react';

interface BoxAnimationProps {
  phase: 'Breathe In' | 'Hold In' | 'Breathe Out' | 'Hold Out';
  duration: number;
}

const BOX_SIZE = 200;
const BORDER_WIDTH = 4;

const BoxAnimation: React.FC<BoxAnimationProps> = ({ phase, duration }) => {
  const [phaseProgress, setPhaseProgress] = useState(0);

  useEffect(() => {
    setPhaseProgress(0);

    let animationId: number;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      setPhaseProgress(progress);

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      }
    };

    if (phase === 'Breathe In' || phase === 'Breathe Out') {
      animationId = requestAnimationFrame(animate);
    } else {
      setPhaseProgress(1);
    }

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [phase, duration]);

  const getProgress = (side: 'top' | 'right' | 'bottom' | 'left') => {
    switch (phase) {
      case 'Breathe In':
        if (side === 'top') return phaseProgress;
        if (side === 'right') return phaseProgress;
        return 0;
      case 'Hold In':
        if (side === 'top' || side === 'right') return 1;
        return 0;
      case 'Breathe Out':
        if (side === 'top' || side === 'right') return 1;
        if (side === 'bottom') return phaseProgress;
        if (side === 'left') return phaseProgress;
        return 0;
      case 'Hold Out':
        return 1;
      default:
        return 0;
    }
  };

  const getSideStyles = (side: 'top' | 'right' | 'bottom' | 'left') => {
    const progress = getProgress(side);

    const baseStyles = {
      position: 'absolute' as const,
      backgroundColor: '#3B82F6',
    };

    switch (side) {
      case 'top':
        return {
          ...baseStyles,
          top: 0,
          left: 0,
          height: `${BORDER_WIDTH}px`,
          width: `${progress * 100}%`,
        };
      case 'right':
        return {
          ...baseStyles,
          top: 0,
          right: 0,
          width: `${BORDER_WIDTH}px`,
          height: `${progress * 100}%`,
        };
      case 'bottom':
        return {
          ...baseStyles,
          bottom: 0,
          right: 0,
          height: `${BORDER_WIDTH}px`,
          width: `${progress * 100}%`,
        };
      case 'left':
        return {
          ...baseStyles,
          bottom: 0,
          left: 0,
          width: `${BORDER_WIDTH}px`,
          height: `${progress * 100}%`,
        };
      default:
        return baseStyles;
    }
  };

  return (
    <div className='relative' style={{ width: BOX_SIZE, height: BOX_SIZE }}>
      <div style={getSideStyles('top')} />
      <div style={getSideStyles('right')} />
      <div style={getSideStyles('bottom')} />
      <div style={getSideStyles('left')} />
    </div>
  );
};

export default BoxAnimation;
