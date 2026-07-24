import React from 'react';
import { motion } from 'framer-motion';
import { useResumes } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Loading } from '@/components/Loading';
import { StatsCard } from '@/components/StatsCard';
import { ProgressBar } from '@/components/ProgressBar';
import { Badge } from '@/components/Badge';

export const AnalyticsPage: React.FC = () => {
  const { data: resumes, isLoading } = useResumes(0, 100);

  if (isLoading) {
    return <Loading fullscreen message="Loading analytics..." />;
  }

  const totalResumes = resumes?.length || 0;
  const averageScore = resumes?.length
    ? Math.round(resumes.reduce((sum: number, r: any) => sum + (r.ats_score || 0), 0) / resumes.length)
    : 0;

  const scoreDistribution = {
    excellent: resumes?.filter((r: any) => r.ats_score >= 80).length || 0,
    good: resumes?.filter((r: any) => r.ats_score >= 60 && r.ats_score < 80).length || 0,
    fair: resumes?.filter((r: any) => r.ats_score >= 40 && r.ats_score < 60).length || 0,
    poor: resumes?.filter((r: any) => r.ats_score < 40).length || 0,
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Analytics Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Track your resume performance and improvement over time
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Resumes"
            value={totalResumes}
            icon="📄"
            color="primary"
          />
          <StatsCard
            title="Average ATS Score"
            value={averageScore}
            icon="⭐"
            color={averageScore >= 80 ? 'success' : averageScore >= 60 ? 'warning' : 'danger'}
          />
          <StatsCard
            title="Top Score"
            value={resumes?.length ? Math.max(...resumes.map((r: any) => r.ats_score || 0)) : 0}
            icon="🏆"
            color="success"
          />
          <StatsCard
            title="Need Improvement"
            value={scoreDistribution.poor + scoreDistribution.fair}
            icon="📈"
            color="warning"
          />
        </div>

        {/* Score Distribution */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-6">Score Distribution</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="success">Excellent</Badge>
                      <span className="text-sm text-slate-500">(80-100)</span>
                    </div>
                    <span className="font-bold text-green-500">{scoreDistribution.excellent}</span>
                  </div>
                  <ProgressBar
                    value={(scoreDistribution.excellent / Math.max(totalResumes, 1)) * 100}
                    variant="success"
                    size="sm"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="info">Good</Badge>
                      <span className="text-sm text-slate-500">(60-79)</span>
                    </div>
                    <span className="font-bold text-blue-500">{scoreDistribution.good}</span>
                  </div>
                  <ProgressBar
                    value={(scoreDistribution.good / Math.max(totalResumes, 1)) * 100}
                    variant="primary"
                    size="sm"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="warning">Fair</Badge>
                      <span className="text-sm text-slate-500">(40-59)</span>
                    </div>
                    <span className="font-bold text-yellow-500">{scoreDistribution.fair}</span>
                  </div>
                  <ProgressBar
                    value={(scoreDistribution.fair / Math.max(totalResumes, 1)) * 100}
                    variant="warning"
                    size="sm"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="error">Poor</Badge>
                      <span className="text-sm text-slate-500">(0-39)</span>
                    </div>
                    <span className="font-bold text-red-500">{scoreDistribution.poor}</span>
                  </div>
                  <ProgressBar
                    value={(scoreDistribution.poor / Math.max(totalResumes, 1)) * 100}
                    variant="danger"
                    size="sm"
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <h3 className="text-xl font-bold mb-6">Recent Resumes</h3>
              <div className="space-y-4">
                {(resumes || []).slice(0, 5).map((resume: any, index: number) => (
                  <motion.div
                    key={resume.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{resume.original_filename}</p>
                      <p className="text-sm text-slate-500">
                        {new Date(resume.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-xl font-bold text-primary-500">{resume.ats_score || 'N/A'}</div>
                      <p className="text-xs text-slate-500">Score</p>
                    </div>
                  </motion.div>
                ))}
                {(!resumes || resumes.length === 0) && (
                  <p className="text-center text-slate-500 py-8">No resumes uploaded yet</p>
                )}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h3 className="text-xl font-bold mb-4">💡 Tips to Improve Your ATS Score</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Use standard section headings (Experience, Education, Skills)',
                'Include relevant keywords from job descriptions',
                'Use bullet points to describe achievements',
                'Keep formatting simple - avoid tables and columns',
                'Save your resume as PDF for best compatibility',
                'Quantify achievements with numbers and percentages',
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-primary-50 dark:bg-primary-950/30 rounded-lg">
                  <span className="text-primary-500 mt-1">💡</span>
                  <p className="text-sm">{tip}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsPage;

