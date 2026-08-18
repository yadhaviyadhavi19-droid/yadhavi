import React, { useEffect, useState, useRef } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  characters?: string;
  speed?: number;
  triggerOnHover?: boolean;
  revealDuration?: number;
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#*/<>~';

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  characters = DEFAULT_CHARS,
  speed = 35,
  triggerOnHover = false,
  revealDuration = 1200,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const isAnimatingRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const startScramble = () => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const startTime = Date.now();
    const length = text.length;

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / revealDuration);
      const solvedIndex = Math.floor(progress * length);

      let result = '';
      for (let i = 0; i < length; i++) {
        if (i < solvedIndex) {
          result += text[i];
        } else if (text[i] === ' ') {
          result += ' ';
        } else {
          result += characters[Math.floor(Math.random() * characters.length)];
        }
      }

      setDisplayText(result);

      if (progress < 1) {
        timeoutRef.current = window.setTimeout(update, speed);
      } else {
        setDisplayText(text);
        isAnimatingRef.current = false;
      }
    };

    update();
  };

  useEffect(() => {
    startScramble();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [text]);

  return (
    <span
      className={`inline-block ${className}`}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
    >
      {displayText}
    </span>
  );
};
