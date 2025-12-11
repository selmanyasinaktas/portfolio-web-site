import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface CardFlipProps {
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  onFlip?: (isFlipped: boolean) => void; // Yeni prop
}

const CardFlip: React.FC<CardFlipProps> = ({ frontContent, backContent, onFlip }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    const newFlipState = !isFlipped;
    setIsFlipped(newFlipState);
    if (onFlip) {
      onFlip(newFlipState); // Kartın durumu parent bileşene gönderiliyor
    }
  };

  return (
    <div
      className="flip-card w-full h-80 perspective cursor-pointer hover:shadow-2xl hover:scale-105 transform transition duration-500 ease-in-out "
      onClick={handleCardClick}
    >
      <motion.div
        className="flip-card-inner w-full h-full relative rounded-xl shadow-lg"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front Side */}
        <div
          className="absolute w-full h-full rounded-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {frontContent}
        </div>

        {/* Back Side */}
        <div
          className="absolute w-full h-full from-blue-100 to-indigo-200 bg-gradient-to-br dark:from-blue-950 dark:to-indigo-900 dark:text-white rounded-xl p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {backContent}
        </div>
      </motion.div>
    </div>
  );
};

export default CardFlip;

