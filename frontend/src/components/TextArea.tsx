import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface TextAreaProps extends Omit<HTMLMotionProps<'textarea'>, 'label'> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          {label}
        </label>
      )}
      <motion.textarea
        whileFocus={{ boxShadow: '0 0 0 3px rgba(14, 165, 233, 0.1)' }}
        className={`w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors resize-none ${className}`}
        rows={4}
        {...props}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default TextArea;
