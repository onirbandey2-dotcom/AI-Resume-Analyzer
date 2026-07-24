import React from 'react';
import { motion } from 'framer-motion';
import { useCurrentUser, useResumes } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Loading } from '@/components/Loading';
import { Button } from '@/components/Button';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: user, isLoading: userLoading } = useCurrentUser();
  const { data: resumes, isLoading: resumesLoading } = useResumes();

  if (userLoading || resumesLoading) {
    return <Loading message="Loading your dashboard..." />;
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold mb-2">Welcome, {user?.username}! 👋</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Analyze your resumes and improve your ATS score
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Resumes', value: resumes?.length || 0 },
            { label: 'Average ATS Score', value: '85' },
            { label: 'Analyses Done', value: '12' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{stat.label}</p>
                <p className="text-4xl font-bold mt-2">{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-xl font-semibold mb-4">📤 Upload Resume</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Upload a new resume and get instant ATS analysis
              </p>
              <Button onClick={() => navigate('/upload')}>Upload Now</Button>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold mb-4">💼 Match with Job</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Paste a job description and see how well your resume matches
              </p>
              <Button onClick={() => navigate('/job-match')}>Start Matching</Button>
            </Card>
          </div>
        </motion.div>

        {/* Recent Resumes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold mb-6">Recent Resumes</h2>
          {resumes && resumes.length > 0 ? (
            <div className="space-y-4">
              {resumes.slice(0, 5).map((resume: any) => (
                <Card key={resume.id} hoverable>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold">{resume.original_filename}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {new Date(resume.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary-500">
                        {resume.ats_score}
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">ATS Score</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <p className="text-center text-slate-600 dark:text-slate-400">
                No resumes uploaded yet. Start by uploading one!
              </p>
              <div className="text-center mt-4">
                <Button onClick={() => navigate('/upload')}>Upload Your First Resume</Button>
              </div>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
