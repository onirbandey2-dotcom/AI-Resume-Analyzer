import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAnalyzeJobDescription } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { TextInput } from '@/components/TextInput';
import { TextArea } from '@/components/TextArea';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Badge } from '@/components/Badge';

export const JobAnalyzerPage: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
  });
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const analyzeMutation = useAnalyzeJobDescription();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAnalyze = async () => {
    if (!formData.title || !formData.description) {
      return;
    }

    try {
      const result = await analyzeMutation.mutateAsync(formData);
      setAnalysisResult(result);
    } catch (error: any) {
      console.error('Analysis failed:', error);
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
          <h1 className="text-4xl font-bold mb-4">Job Description Analyzer</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Analyze job descriptions to extract key skills, requirements, and insights
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <h2 className="text-2xl font-bold mb-6">Enter Job Description</h2>

              <div className="space-y-4">
                <TextInput
                  label="Job Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Senior Software Engineer"
                />

                <TextInput
                  label="Company (optional)"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                />

                <TextArea
                  label="Job Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Paste the full job description here..."
                  rows={15}
                />

                <Button
                  onClick={handleAnalyze}
                  className="w-full"
                  loading={analyzeMutation.isPending}
                  disabled={!formData.title || !formData.description}
                >
                  Analyze Job Description
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {analyzeMutation.isPending && <Loading message="Analyzing job description..." />}

            {analysisResult && !analyzeMutation.isPending && (
              <div className="space-y-6">
                <Card>
                  <h2 className="text-2xl font-bold mb-4">Analysis Results</h2>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {analysisResult.title && <Badge variant="info" size="md">{analysisResult.title}</Badge>}
                    {analysisResult.company && <Badge variant="default" size="md">{analysisResult.company}</Badge>}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Required Experience: {analysisResult.required_experience_years}+ years
                  </p>
                </Card>

                {/* Required Skills */}
                <Card>
                  <h3 className="text-xl font-bold mb-4">🎯 Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {(analysisResult.skills || []).map((skill: string, i: number) => (
                      <Badge key={i} variant="success">{skill}</Badge>
                    ))}
                    {(!analysisResult.skills || analysisResult.skills.length === 0) && (
                      <p className="text-slate-500">No skills extracted</p>
                    )}
                  </div>
                </Card>

                {/* Keywords */}
                <Card>
                  <h3 className="text-xl font-bold mb-4">🔑 Key Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {(analysisResult.keywords || []).map((keyword: string, i: number) => (
                      <Badge key={i} variant="info">{keyword}</Badge>
                    ))}
                    {(!analysisResult.keywords || analysisResult.keywords.length === 0) && (
                      <p className="text-slate-500">No keywords extracted</p>
                    )}
                  </div>
                </Card>

                {/* Required Education */}
                {analysisResult.required_education && analysisResult.required_education.length > 0 && (
                  <Card>
                    <h3 className="text-xl font-bold mb-4">🎓 Required Education</h3>
                    <ul className="space-y-2">
                      {analysisResult.required_education.map((edu: string, i: number) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-primary-500">•</span>
                          {edu}
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            )}

            {!analysisResult && !analyzeMutation.isPending && (
              <Card>
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">📋</div>
                  <h3 className="text-xl font-bold mb-2">No Analysis Yet</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Enter a job title and paste a job description, then click analyze to see the results.
                  </p>
                </div>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JobAnalyzerPage;

