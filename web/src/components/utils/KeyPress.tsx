import React from 'react';
import { useKeyPress } from '../../hooks/useKeyPress';

interface KeyPressProps {
  targetKeys: string[];
  onKeyPress: () => void;
  children: React.ReactNode;
}

export const KeyPress: React.FC<KeyPressProps> = ({
  targetKeys,
  onKeyPress,
  children
}) => {
  const isPressed = useKeyPress(targetKeys);

  React.useEffect(() => {
    if (isPressed) {
      onKeyPress();
    }
  }, [isPressed, onKeyPress]);

  return <>{children}</>;
};
