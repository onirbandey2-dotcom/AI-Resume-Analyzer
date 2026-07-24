import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useResumes, useInterviewPrep, useCareerRoadmap } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Select } from '@/components/Select';
import { Tabs } from '@/components/Tabs';
import { Badge } from '@/components/Badge';

export const InterviewPrepPage: React.FC = () => {
  const { data: resumes } = useResumes();
  const [selectedResumeId, setSelectedResumeId] = useState<number | null>(null);
  const { data: interviewPrep, isLoading: prepLoading } = useInterviewPrep(selectedResumeId);
  const { data: careerRoadmap, isLoading: roadmapLoading } = useCareerRoadmap(selectedResumeId);
  const [activeTab, setActiveTab] = useState('interview');

  const resumeOptions = (resumes || []).map((r: any) => ({
    value: r.id,
    label: r.original_filename,
  }));

  const tabs = [
    { id: 'interview', label: 'Interview Questions', icon: '🎯' },
    { id: 'roadmap', label: 'Career Roadmap', icon: '🗺️' },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Interview Preparation</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Prepare for interviews with AI-generated questions and career guidance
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
              placeholder="Choose a resume to prepare with..."
              options={resumeOptions}
              value={selectedResumeId || ''}
              onChange={(e) => setSelectedResumeId(Number(e.target.value))}
            />
          </Card>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6"
        >
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </motion.div>

        {!selectedResumeId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="text-center py-12">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-2">Select a Resume</h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Choose a resume above to get interview questions and career guidance tailored to your profile.
                </p>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Interview Questions Tab */}
        {activeTab === 'interview' && selectedResumeId && (
          <>
            {prepLoading && <Loading message="Generating interview questions..." />}

            {interviewPrep && !prepLoading && (
              <div className="space-y-6">
                {/* HR Questions */}
                {interviewPrep.hr_questions && interviewPrep.hr_questions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span>🤝</span> HR Interview Questions
                      </h3>
                      <div className="space-y-4">
                        {interviewPrep.hr_questions.map((q: any, i: number) => (
                          <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <p className="font-semibold mb-2">
                              <span className="text-primary-500">Q{i + 1}:</span> {q.question}
                            </p>
                            {q.tips && (
                              <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/30 rounded">
                                <p className="text-sm text-blue-700 dark:text-blue-400">
                                  <span className="font-medium">💡 Tip:</span> {q.tips}
                                </p>
                              </div>
                            )}
                            {q.sample_answer && (
                              <div className="mt-2 p-3 bg-green-50 dark:bg-green-950/30 rounded">
                                <p className="text-sm text-green-700 dark:text-green-400">
                                  <span className="font-medium">📝 Sample Answer:</span> {q.sample_answer}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                )}

                {/* Technical Questions */}
                {interviewPrep.technical_questions && interviewPrep.technical_questions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span>💻</span> Technical Questions
                      </h3>
                      <div className="space-y-4">
                        {interviewPrep.technical_questions.map((q: any, i: number) => (
                          <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <p className="font-semibold mb-2">
                              <span className="text-primary-500">Q{i + 1}:</span> {q.question}
                            </p>
                            {q.tips && (
                              <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/30 rounded">
                                <p className="text-sm text-blue-700 dark:text-blue-400">
                                  <span className="font-medium">💡 Tip:</span> {q.tips}
                                </p>
                              </div>
                            )}
                            {q.sample_answer && (
                              <div className="mt-2 p-3 bg-green-50 dark:bg-green-950/30 rounded">
                                <p className="text-sm text-green-700 dark:text-green-400">
                                  <span className="font-medium">📝 Sample Answer:</span> {q.sample_answer}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                )}

                {/* Project Questions */}
                {interviewPrep.project_questions && interviewPrep.project_questions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card>
                      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <span>🚀</span> Project-Based Questions
                      </h3>
                      <div className="space-y-4">
                        {interviewPrep.project_questions.map((q: any, i: number) => (
                          <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                            <p className="font-semibold mb-2">
                              <span className="text-primary-500">Q{i + 1}:</span> {q.question}
                            </p>
                            {q.tips && (
                              <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/30 rounded">
                                <p className="text-sm text-blue-700 dark:text-blue-400">
                                  <span className="font-medium">💡 Tip:</span> {q.tips}
                                </p>
                              </div>
                            )}
                            {q.sample_answer && (
                              <div className="mt-2 p-3 bg-green-50 dark:bg-green-950/30 rounded">
                                <p className="text-sm text-green-700 dark:text-green-400">
                                  <span className="font-medium">📝 Sample Answer:</span> {q.sample_answer}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                )}
              </div>
            )}
          </>
        )}

        {/* Career Roadmap Tab */}
        {activeTab === 'roadmap' && selectedResumeId && (
          <>
            {roadmapLoading && <Loading message="Generating career roadmap..." />}

            {careerRoadmap && !roadmapLoading && (
              <div className="space-y-6">
                {/* Current Role Assessment */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <h3 className="text-xl font-bold mb-4">📊 Current Role Assessment</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      {careerRoadmap.current_role_assessment}
                    </p>
                  </Card>
                </motion.div>

                {/* Next Career Steps */}
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card>
                      <h3 className="text-xl font-bold mb-4">🎯 Next Career Steps</h3>
                      <ul className="space-y-3">
                        {careerRoadmap.next_career_steps.map((step: string, i: number) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary-500 mt-1">→</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>

                  {/* Required Skills */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card>
                      <h3 className="text-xl font-bold mb-4">🛠️ Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {careerRoadmap.required_skills.map((skill: string, i: number) => (
                          <Badge key={i} variant="info" size="md">{skill}</Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Recommended Certifications */}
                  {careerRoadmap.recommended_certifications && careerRoadmap.recommended_certifications.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Card>
                        <h3 className="text-xl font-bold mb-4">📜 Recommended Certifications</h3>
                        <ul className="space-y-2">
                          {careerRoadmap.recommended_certifications.map((cert: string, i: number) => (
                            <li key={i} className="flex items-center gap-2">
                              <Badge variant="success">{cert}</Badge>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>
                  )}

                  {/* Suggested Projects */}
                  {careerRoadmap.suggested_projects && careerRoadmap.suggested_projects.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <Card>
                        <h3 className="text-xl font-bold mb-4">💡 Suggested Projects</h3>
                        <ul className="space-y-2">
                          {careerRoadmap.suggested_projects.map((project: string, i: number) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="text-primary-500">•</span>
                              <span>{project}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>
                  )}
                </div>

                {/* Timeline and Salary */}
                <div className="grid md:grid-cols-2 gap-6">
                  {careerRoadmap.timeline_months && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Card>
                        <h3 className="text-xl font-bold mb-4">📅 Timeline</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">🗓️</span>
                          <div>
                            <p className="text-2xl font-bold text-primary-500">
                              {careerRoadmap.timeline_months} months
                            </p>
                            <p className="text-sm text-slate-500">Estimated time to achieve goals</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )}

                  {careerRoadmap.salary_growth_potential && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <Card>
                        <h3 className="text-xl font-bold mb-4">💰 Salary Growth Potential</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">📈</span>
                          <div>
                            <p className="text-2xl font-bold text-green-500">
                              {careerRoadmap.salary_growth_potential}
                            </p>
                            <p className="text-sm text-slate-500">Expected growth in your field</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default InterviewPrepPage;

