import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResumes, useATSAnalysis } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { ProgressBar } from '@/components/ProgressBar';
import { Select } from '@/components/Select';
import { Badge } from '@/components/Badge';

export const ATSScorePage: React.FC = () => {
  const navigate = useNavigate();
  const { data: resumes, isLoading: resumesLoading } = useResumes();
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const { data: atsAnalysis, isLoading: atsLoading } = useATSAnalysis(selectedResumeId);

  const resumeOptions = (resumes || []).map((r: any) => ({
    value: r.id,
    label: r.original_filename,
  }));

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">ATS Score Analysis</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Detailed ATS compatibility scoring for your resumes
          </p>
        </motion.div>

        {/* Resume Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <Select
                  label="Select Resume"
                  placeholder="Choose a resume to analyze..."
                  options={resumeOptions}
                  value={selectedResumeId || ''}
                  onChange={(e) => setSelectedResumeId(Number(e.target.value))}
                />
              </div>
              <Button onClick={() => navigate('/upload')} variant="secondary">
                Upload New Resume
              </Button>
            </div>
          </Card>
        </motion.div>

        {resumesLoading && <Loading message="Loading resumes..." />}

        {atsLoading && <Loading message="Analyzing ATS score..." />}

        {atsAnalysis && !atsLoading && (
          <>
            {/* Overall Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <Card>
                <div className="text-center py-6">
                  <div className="text-7xl font-bold text-primary-500 mb-4">
                    {atsAnalysis.ats_score}
                  </div>
                  <h2 className="text-2xl font-bold mb-2">Overall ATS Score</h2>
                  <div className="flex justify-center gap-4">
                    <Badge variant={atsAnalysis.ats_score >= 80 ? 'success' : atsAnalysis.ats_score >= 60 ? 'warning' : 'error'}>
                      {atsAnalysis.ats_score >= 80 ? 'Excellent' : atsAnalysis.ats_score >= 60 ? 'Good' : 'Needs Improvement'}
                    </Badge>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Scoring Breakdown */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {Object.entries(atsAnalysis.scoring_breakdown || {}).map(([category, data]: [string, any], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold capitalize">{category.replace(/_/g, ' ')}</h3>
                      <span className="text-lg font-bold">
                        {data.score}/{data.max_score}
                      </span>
                    </div>
                    <ProgressBar
                      value={(data.score / data.max_score) * 100}
                      variant={data.score / data.max_score >= 0.8 ? 'success' : data.score / data.max_score >= 0.6 ? 'warning' : 'danger'}
                      size="md"
                    />
                    {data.details && data.details.length > 0 && (
                      <div className="mt-3 space-y-1">
                        {data.details.map((detail: string, i: number) => (
                          <p key={i} className="text-sm text-slate-500 dark:text-slate-400">• {detail}</p>
                        ))}
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {atsAnalysis.strengths && atsAnalysis.strengths.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card>
                    <h3 className="text-xl font-bold mb-4 text-green-600">✓ Strengths</h3>
                    <ul className="space-y-2">
                      {atsAnalysis.strengths.map((s: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-green-500">•</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              )}

              {atsAnalysis.weaknesses && atsAnalysis.weaknesses.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Card>
                    <h3 className="text-xl font-bold mb-4 text-orange-600">⚠ Weaknesses</h3>
                    <ul className="space-y-2">
                      {atsAnalysis.weaknesses.map((w: string, i: number) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-orange-500">•</span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Suggestions */}
            {atsAnalysis.suggestions && atsAnalysis.suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <Card>
                  <h3 className="text-xl font-bold mb-4 text-blue-600">💡 Suggestions</h3>
                  <ul className="space-y-3">
                    {atsAnalysis.suggestions.map((suggestion: string, i: number) => (
                      <li key={i} className="flex gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                        <span className="text-blue-500 mt-1">→</span>
                        <div>
                          <p className="font-medium">{suggestion}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )}
          </>
        )}

        {!atsAnalysis && !atsLoading && !resumesLoading && selectedResumeId && (
          <Card>
            <p className="text-center text-slate-500">No analysis data available for this resume.</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ATSScorePage;

