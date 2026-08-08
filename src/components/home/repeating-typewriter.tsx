
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const RepeatingTypewriter = ({
  text,
  speed = 80,
  repeatDelay = 6000,
}: {
  text: string;
  speed?: number;
  repeatDelay?: number;
}) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let typeInterval: NodeJS.Timeout | undefined;
    
    const runAnimation = () => {
      if (typeInterval) clearInterval(typeInterval);

      setDisplayedText('');
      let charIndex = 0;
      
      typeInterval = setInterval(() => {
        if (charIndex < text.length) {
          setDisplayedText(text.substring(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typeInterval as NodeJS.Timeout);
        }
      }, speed);
    };

    runAnimation();
    const cycleInterval = setInterval(runAnimation, repeatDelay);

    return () => {
      if (typeInterval) clearInterval(typeInterval);
      clearInterval(cycleInterval);
    };
  }, [text, speed, repeatDelay]);

  return (
    <>
      {displayedText}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        className="ml-1"
      >
        |
      </motion.span>
    </>
  );
};
