import React from 'react';
import { motion } from 'framer-motion';

const HeroAnimation = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Central AI Brain */}
      <motion.div
        className="relative"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="w-64 h-64 relative">
          {/* Brain Core */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full opacity-20"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />
          
          {/* Neural Network Lines */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 origin-left"
              style={{
                rotate: `${i * 45}deg`,
                translateX: '-50%',
                translateY: '-50%',
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
              }}
            >
              <div className="w-32 h-0.5 bg-gradient-to-r from-blue-400 to-transparent" />
              <motion.div
                className="w-3 h-3 bg-blue-400 rounded-full absolute right-0 top-1/2 transform -translate-y-1/2"
                animate={{
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.25,
                }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full"
          animate={{
            x: [0, Math.random() * 200 - 100],
            y: [0, Math.random() * 200 - 100],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.1,
          }}
          style={{
            left: `${50 + (Math.random() * 60 - 30)}%`,
            top: `${50 + (Math.random() * 60 - 30)}%`,
          }}
        />
      ))}

      {/* Data Streams */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${20 + i * 12}%`,
            top: '10%',
            height: '80%',
          }}
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          <div className="w-px h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-30" />
          {[...Array(5)].map((_, j) => (
            <motion.div
              key={j}
              className="absolute w-2 h-2 bg-blue-400 rounded-full left-1/2 transform -translate-x-1/2"
              style={{
                top: `${j * 20}%`,
              }}
              animate={{
                y: [0, 400],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5 + j * 0.2,
                ease: "linear",
              }}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export default HeroAnimation;