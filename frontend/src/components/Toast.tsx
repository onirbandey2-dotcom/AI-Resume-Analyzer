import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onClose,
}) => {
  React.useEffect(() => {
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors = {
    success: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/50',
    error: 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/50',
    info: 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/50',
    warning: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/50',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={clsx(
        'fixed top-4 right-4 px-4 py-3 rounded-lg border backdrop-blur-sm',
        colors[type]
      )}
    >
      <p className="font-medium">{message}</p>
    </motion.div>
  );
};

export default Toast;
