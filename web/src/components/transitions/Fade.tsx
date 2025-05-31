import React from 'react';

interface FadeProps {
  isVisible: boolean;
  children: React.ReactNode;
  duration?: number;
}

export const Fade: React.FC<FadeProps> = ({
  isVisible,
  children,
  duration = 300
}) => {
  return (
    <div
      className={`transition-opacity ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
};