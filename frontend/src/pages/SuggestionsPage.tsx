import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useResumes, useSuggestions } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Select } from '@/components/Select';
import { Badge } from '@/components/Badge';

export const SuggestionsPage: React.FC = () => {
  const { data: resumes } = useResumes();
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const { data: suggestions, isLoading } = useSuggestions(selectedResumeId);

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
          <h1 className="text-4xl font-bold mb-4">AI Suggestions</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Get AI-powered suggestions to improve your resume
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
            <Select
              label="Select Resume"
              placeholder="Choose a resume to get suggestions..."
              options={resumeOptions}
              value={selectedResumeId || ''}
              onChange={(e) => setSelectedResumeId(Number(e.target.value))}
            />
          </Card>
        </motion.div>

        {isLoading && <Loading message="Generating AI suggestions..." />}

        {suggestions && !isLoading && (
          <div className="space-y-6">
            {/* Professional Suggestions */}
            {suggestions.professional_suggestions && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <h3 className="text-xl font-bold mb-4">💡 Professional Suggestions</h3>
                  <ul className="space-y-3">
                    {suggestions.professional_suggestions.map((s: string, i: number) => (
                      <li key={i} className="flex gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                        <span className="text-blue-500 mt-1">→</span>
                        <p>{s}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {/* Action Verbs */}
              {suggestions.action_verbs && suggestions.action_verbs.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <h3 className="text-xl font-bold mb-4">⚡ Action Verbs to Use</h3>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.action_verbs.map((verb: string, i: number) => (
                        <Badge key={i} variant="success" size="md">{verb}</Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Technical Skills */}
              {suggestions.technical_skills_to_add && suggestions.technical_skills_to_add.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card>
                    <h3 className="text-xl font-bold mb-4">🛠️ Technical Skills to Add</h3>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.technical_skills_to_add.map((skill: string, i: number) => (
                        <Badge key={i} variant="info" size="md">{skill}</Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Soft Skills */}
            {suggestions.soft_skills_to_highlight && suggestions.soft_skills_to_highlight.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Card>
                  <h3 className="text-xl font-bold mb-4">🤝 Soft Skills to Highlight</h3>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.soft_skills_to_highlight.map((skill: string, i: number) => (
                      <Badge key={i} variant="warning" size="md">{skill}</Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        )}

        {!suggestions && !isLoading && !selectedResumeId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🤖</div>
                <h3 className="text-xl font-bold mb-2">Select a Resume</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Choose a resume above to get AI-powered suggestions for improvement.
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SuggestionsPage;

