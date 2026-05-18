import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RotatingText({
  texts,
  mainClassName = "",
  initial = { y: "100%" },
  animate = { y: 0 },
  exit = { y: "-120%" },
  transition = { type: "spring", damping: 30, stiffness: 400 },
  rotationInterval = 2500,
  staggerDuration = 0.025,
  staggerFrom = "last"
}: any) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, rotationInterval);
    return () => clearInterval(interval);
  }, [texts, rotationInterval]);

  const currentText = texts[index];
  const elements = currentText.split("");

  return (
    <span className={`inline-grid ${mainClassName}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          className="col-start-1 row-start-1 flex whitespace-pre"
        >
          {elements.map((char: string, i: number) => {
            const delay = staggerFrom === "last" 
              ? (elements.length - 1 - i) * staggerDuration 
              : i * staggerDuration;
            
            return (
              <motion.span
                key={`${index}-${i}`}
                initial={initial}
                animate={animate}
                exit={exit}
                transition={{ ...transition, delay }}
                className="inline-block"
              >
                {char}
              </motion.span>
            );
          })}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
