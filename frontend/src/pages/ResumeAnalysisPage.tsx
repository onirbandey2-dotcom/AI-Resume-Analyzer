import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResumeDetail, useATSAnalysis } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';

export const ResumeAnalysisPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const resumeId = id ? Number(id) : null;
  const { data: resume, isLoading: resumeLoading } = useResumeDetail(resumeId);
  const { data: atsAnalysis, isLoading: atsLoading } = useATSAnalysis(resumeId);

  if (resumeLoading || atsLoading) {
    return <Loading fullscreen message="Loading analysis..." />;
  }

  if (!resume || !atsAnalysis) {
    return (
      <div className="min-h-screen py-8 px-4">
        <Card>
          <p className="text-center text-red-500">Resume not found</p>
          <div className="text-center mt-4">
            <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">{resume.original_filename}</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Uploaded on {new Date(resume.created_at).toLocaleDateString()}
          </p>
        </motion.div>

        {/* ATS Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">ATS Score</h2>
                <p className="text-slate-600 dark:text-slate-400">Overall resume quality</p>
              </div>
              <div className="text-6xl font-bold text-primary-500">{resume.ats_score}</div>
            </div>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Scoring Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <h3 className="text-xl font-bold mb-6">Scoring Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(atsAnalysis.scoring_breakdown).map(([category, score]: [string, any]) => (
                  <div key={category}>
                    <div className="flex justify-between mb-2">
                      <span className="capitalize font-medium">{category.replace('_', ' ')}</span>
                      <span>{score}/20</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: `${(score / 20) * 100}%` }}
                        className="bg-primary-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-4">Actions</h3>
              <div className="space-y-3">
                <Button onClick={() => navigate('/job-match', { state: { resumeId: id } })} className="w-full">
                  Match with Job
                </Button>
                <Button onClick={() => navigate('/suggestions', { state: { resumeId: id } })} variant="secondary" className="w-full">
                  Get Suggestions
                </Button>
                <Button onClick={() => navigate('/interview-prep', { state: { resumeId: id } })} variant="secondary" className="w-full">
                  Interview Prep
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-4 text-green-600">✓ Strengths</h3>
              <ul className="space-y-2">
                {resume.strengths?.map((strength: string, index: number) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>{strength}</span>
                  </li>
                )) || <li>No strengths identified</li>}
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-4 text-orange-600">⚠ Weaknesses</h3>
              <ul className="space-y-2">
                {resume.weaknesses?.map((weakness: string, index: number) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-orange-500">•</span>
                    <span>{weakness}</span>
                  </li>
                )) || <li>No weaknesses identified</li>}
              </ul>
            </Card>
          </motion.div>
        </div>

        {/* Summary */}
        {resume.summary && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-4">AI Summary</h3>
              <p className="text-slate-600 dark:text-slate-400">{resume.summary}</p>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalysisPage;
