import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUploadResume } from '@/hooks/useApi';
import { SimpleFileUpload } from '@/components/FileUpload';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';

export const ResumeUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const uploadResume = useUploadResume();
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDrop = async (files: File[]) => {
    if (files.length === 0) return;

    const file = files[0];

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file');
      return;
    }

    // Validate file size
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert('File size must be less than 10MB');
      return;
    }

    try {
      setUploadProgress(33);
      const response = await uploadResume.mutateAsync(file);
      setUploadProgress(66);

      // Navigate to analysis page
      setTimeout(() => {
        navigate(`/resume/${response.id}/analysis`);
      }, 500);
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Error uploading resume');
    }
  };

  if (uploadResume.isPending) {
    return <Loading fullscreen message="Analyzing your resume..." />;
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Upload Your Resume</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Upload your resume to get instant ATS analysis and personalized recommendations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <SimpleFileUpload onDrop={handleDrop} />

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="mt-6">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: `${uploadProgress}%` }}
                    className="bg-primary-500 h-2 rounded-full"
                  />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                  {uploadProgress}% complete
                </p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Info Cards */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'What we analyze',
              items: ['Contact information', 'Skills and keywords', 'Work experience', 'Education', 'Formatting and structure'],
            },
            {
              title: 'What you get',
              items: ['ATS score 0-100', 'Detailed feedback', 'Actionable recommendations', 'Strengths and weaknesses', 'Instant insights'],
            },
          ].map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card>
                <h3 className="font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                      <span className="text-primary-500">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeUploadPage;

