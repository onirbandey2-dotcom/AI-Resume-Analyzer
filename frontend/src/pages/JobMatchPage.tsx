import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useMatchResumeWithJob, useJobDescriptions } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { TextArea } from '@/components/TextArea';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';

export const JobMatchPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [jobDescription, setJobDescription] = useState('');
  const [resumeId, setResumeId] = useState<number>(location.state?.resumeId || 0);
  const matchMutation = useMatchResumeWithJob();
  const { data: jobDescriptions } = useJobDescriptions();

  const handleMatch = async () => {
    if (!resumeId || !jobDescription.trim()) {
      alert('Please select a resume and enter a job description');
      return;
    }

    try {
      const jobData = {
        title: 'Job Position',
        company: 'Company',
        description: jobDescription,
        save: true,
      };

      // First save job description, then match
      const response = await matchMutation.mutateAsync({
        resume_id: resumeId,
        job_description: jobData,
      });

      // Navigate to results page
      navigate('/job-match-results', { state: { matchResults: response } });
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Error matching resume with job');
    }
  };

  if (matchMutation.isPending) {
    return <Loading fullscreen message="Analyzing job match..." />;
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Match Resume with Job</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Analyze how well your resume matches a job description
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Enter Job Details</h2>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Select Resume</label>
                <select
                  value={resumeId}
                  onChange={(e) => setResumeId(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-900"
                >
                  <option value="">Choose a resume...</option>
                  {jobDescriptions?.map((resume: any) => (
                    <option key={resume.id} value={resume.id}>
                      {resume.original_filename}
                    </option>
                  ))}
                </select>
              </div>

              <TextArea
                label="Job Description"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={12}
              />

              <Button onClick={handleMatch} className="w-full mt-6">
                Analyze Match
              </Button>
            </Card>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-4">What We Analyze</h3>
              <ul className="space-y-3">
                <li className="flex gap-2">
                  <span className="text-primary-500">✓</span>
                  <div>
                    <p className="font-semibold">Skill Match</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Your skills vs required</p>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-500">✓</span>
                  <div>
                    <p className="font-semibold">Keywords</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Job keywords found</p>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-500">✓</span>
                  <div>
                    <p className="font-semibold">Experience</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Years requirement</p>
                  </div>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary-500">✓</span>
                  <div>
                    <p className="font-semibold">Education</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Qualification match</p>
                  </div>
                </li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JobMatchPage;
