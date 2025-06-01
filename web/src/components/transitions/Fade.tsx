// Fade.tsx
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
      className={`fade-transition ${isVisible ? 'fade-transition--visible' : 'fade-transition--hidden'}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
};

// SlideUp.tsx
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
      className={`slide-up-transition ${isVisible ? 'slide-up-transition--visible' : 'slide-up-transition--hidden'}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
};