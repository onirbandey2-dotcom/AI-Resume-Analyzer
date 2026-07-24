import React from 'react';
import { motion } from 'framer-motion';

interface LoadingProps {
  fullscreen?: boolean;
  message?: string;
}

export const Loading: React.FC<LoadingProps> = ({ fullscreen = false, message = 'Loading...' }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-primary-200 dark:border-primary-800 border-t-primary-500 rounded-full"
      />
      <p className="text-slate-600 dark:text-slate-400 font-medium">{message}</p>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return <div className="flex items-center justify-center min-h-96">{content}</div>;
};

export default Loading;
