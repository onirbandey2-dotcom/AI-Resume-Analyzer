import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, hoverable = true }) => {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4 } : {}}
      className={clsx(
        'bg-white dark:bg-slate-900 rounded-lg shadow-md dark:shadow-slate-700/30 p-6 transition-all duration-200',
        hoverable && 'hover:shadow-lg dark:hover:shadow-slate-700/50 cursor-default',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default Card;
