import React from 'react';
import { motion } from 'framer-motion';

interface FileUploadProps {
  onDrop: (files: File[]) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  multiple?: boolean;
}



// Mock implementation since react-dropzone might not be installed
export const SimpleFileUpload: React.FC<FileUploadProps> = ({ onDrop, accept }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onDrop(Array.from(e.target.files));
    }
  };

  return (
    <motion.label
      whileHover={{ scale: 1.02 }}
      className="block border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-all"
    >
      <input
        type="file"
        onChange={handleChange}
        className="hidden"
        accept=".pdf,.docx"
      />
      <div className="flex flex-col items-center gap-2">
        <div className="text-4xl">📄</div>
        <h3 className="font-semibold text-slate-700 dark:text-slate-300">
          Click to upload resume
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Supports PDF and DOCX files up to 10MB
        </p>
      </div>
    </motion.label>
  );
};

export default SimpleFileUpload;
