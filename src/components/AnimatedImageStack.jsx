import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AnimatedImageStack({ images, infoInView }) {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % images.length);
  };

  const randomRotations = [-4, 5, -3, 4];

  return (
    <div 
      onClick={handleNext}
      style={{ position: 'relative', width: '100%', height: '100%', cursor: 'pointer', perspective: 1000 }}
    >
      <AnimatePresence>
        {images.map((src, index) => {
          const isActive = index === active;
          const pos = (index - active + images.length) % images.length;
          
          return (
            <motion.img
              key={index}
              src={src}
              alt={`Profile image ${index}`}
              className="about__photo"
              initial={{
                opacity: 0,
                scale: 0.8,
                rotate: randomRotations[index % randomRotations.length],
                y: 0,
              }}
              animate={{
                opacity: infoInView ? (pos < 3 ? 1 : 0) : 0,
                scale: infoInView ? (1 - pos * 0.06) : 0.8,
                rotate: infoInView ? (isActive ? 0 : randomRotations[index % randomRotations.length]) : randomRotations[index % randomRotations.length],
                zIndex: images.length - pos,
                y: infoInView ? (isActive ? [0, -20, 0] : pos * 15) : 0,
                x: infoInView ? (isActive ? [0, -10, 0] : pos * (index % 2 === 0 ? 5 : -5)) : 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                rotate: randomRotations[index % randomRotations.length],
              }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0.0, 0.2, 1], // easeInOut equivalent
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transformOrigin: 'bottom center',
                borderRadius: '24px',
                boxShadow: pos === 0 ? '0 20px 40px rgba(0,0,0,0.5)' : '0 10px 20px rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
