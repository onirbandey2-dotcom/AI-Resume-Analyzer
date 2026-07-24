import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useResumes, useJobDescriptions, useGenerateCoverLetter } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { TextInput } from '@/components/TextInput';
import { TextArea } from '@/components/TextArea';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Select } from '@/components/Select';

export const CoverLetterPage: React.FC = () => {
  const { data: resumes } = useResumes();
  const { data: jobs } = useJobDescriptions();
  const generateCoverLetter = useGenerateCoverLetter();

  const [formData, setFormData] = useState({
    resumeId: 0,
    jobId: 0,
    companyName: '',
    role: '',
    additionalNotes: '',
  });
  const [generatedLetter, setGeneratedLetter] = useState<string>('');

  const resumeOptions = (resumes || []).map((r: any) => ({
    value: r.id,
    label: r.original_filename,
  }));

  const jobOptions = (jobs || []).map((j: any) => ({
    value: j.id,
    label: `${j.title}${j.company ? ` - ${j.company}` : ''}`,
  }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.resumeId || !formData.companyName || !formData.role) {
      return;
    }

    try {
      const response = await generateCoverLetter.mutateAsync({
        resumeId: Number(formData.resumeId),
        jobId: Number(formData.jobId),
        companyName: formData.companyName,
        role: formData.role,
      });
      setGeneratedLetter(response.cover_letter || response.content || JSON.stringify(response));
    } catch (error: any) {
      console.error('Generation failed:', error);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Cover Letter Generator</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Generate professional cover letters tailored to your resume and job applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Cover Letter Details</h2>

              <div className="space-y-4">
                <Select
                  label="Select Resume"
                  placeholder="Choose your resume..."
                  options={resumeOptions}
                  name="resumeId"
                  value={formData.resumeId}
                  onChange={handleChange}
                />

                <Select
                  label="Select Job (optional)"
                  placeholder="Choose a job description..."
                  options={jobOptions}
                  name="jobId"
                  value={formData.jobId}
                  onChange={handleChange}
                />

                <TextInput
                  label="Company Name"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                />

                <TextInput
                  label="Role / Position"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                />

                <TextArea
                  label="Additional Notes (optional)"
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleChange}
                  placeholder="Any specific points you want to highlight..."
                  rows={4}
                />

                <Button
                  onClick={handleGenerate}
                  className="w-full"
                  loading={generateCoverLetter.isPending}
                  disabled={!formData.resumeId || !formData.companyName || !formData.role}
                >
                  Generate Cover Letter
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Generated Letter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Generated Cover Letter</h2>

              {generateCoverLetter.isPending && (
                <Loading message="Generating your cover letter..." />
              )}

              {generatedLetter && !generateCoverLetter.isPending && (
                <div>
                  <div className="prose dark:prose-invert max-w-none mb-6">
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 whitespace-pre-wrap font-serif text-slate-700 dark:text-slate-300">
                      {generatedLetter}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={() => navigator.clipboard.writeText(generatedLetter)}>
                      Copy to Clipboard
                    </Button>
                    <Button variant="secondary">Download as PDF</Button>
                  </div>
                </div>
              )}

              {!generatedLetter && !generateCoverLetter.isPending && (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">📝</div>
                  <h3 className="text-xl font-bold mb-2">No Cover Letter Yet</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Fill in the details and click generate to create a professional cover letter.
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CoverLetterPage;

