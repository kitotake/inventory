import React from 'react';

interface SlideUpProps {
  isVisible: boolean;
  children: React.ReactNode;
  duration?: number;
}

export const SlideUp: React.FC<SlideUpProps> = ({
  isVisible,
  children,
  duration = 300
}) => {
  return (
    <div
      className={`transition-all ease-in-out ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0'
      }`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
};