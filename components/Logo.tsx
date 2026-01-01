'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function Logo() {
  return (
    <motion.div
      className="flex items-center space-x-3 rtl:space-x-reverse group"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Modern Marketing Logo */}
      <div className="relative">
        <motion.div
          className="relative"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          {/* Glowing background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary-400 via-accent-500 to-primary-600 rounded-2xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300 -z-10"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.7, 0.9, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Main icon container */}
          <motion.div
            className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-600 flex items-center justify-center shadow-2xl overflow-hidden"
            animate={{
              boxShadow: [
                '0 20px 40px rgba(14, 165, 233, 0.3)',
                '0 25px 50px rgba(217, 70, 239, 0.4)',
                '0 20px 40px rgba(14, 165, 233, 0.3)',
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              }}
            />
            
            {/* Icon */}
            <motion.div
              className="relative z-10"
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Zap 
                className="w-6 h-6 text-white" 
                strokeWidth={3}
                fill="white"
              />
            </motion.div>
            
            {/* Corner accent */}
            <motion.div
              className="absolute top-0 right-0 w-3 h-3 bg-white/30 rounded-bl-2xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
          
          {/* Floating particles */}
          <motion.div
            className="absolute -top-1 -right-1 w-2 h-2 bg-accent-400 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 1, 0.8],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-primary-400 rounded-full"
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.6, 1, 0.6],
              x: [0, -3, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </motion.div>
      </div>
      
      {/* Logo Text */}
      <div className="flex flex-col">
        <motion.span
          className="text-2xl font-black bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 bg-clip-text text-transparent tracking-tight"
          whileHover={{ scale: 1.02 }}
        >
          Marketo
        </motion.span>
        <motion.span
          className="text-[9px] font-bold text-primary-500 dark:text-primary-400 uppercase tracking-widest -mt-0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Marketing
        </motion.span>
      </div>
    </motion.div>
  );
}

