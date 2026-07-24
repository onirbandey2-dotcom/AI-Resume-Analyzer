import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"
          >
            AI Resume Analyzer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto"
          >
            Get your resume analyzed by AI, receive actionable feedback, and land your dream job with our ATS Score Checker.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Key Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '📊',
                title: 'ATS Score Analysis',
                description: 'Get detailed ATS compatibility scores and recommendations.',
              },
              {
                icon: '🤖',
                title: 'AI-Powered Insights',
                description: 'Receive personalized suggestions to improve your resume.',
              },
              {
                icon: '💼',
                title: 'Job Matching',
                description: 'Compare your resume with job descriptions.',
              },
              {
                icon: '📝',
                title: 'Cover Letter Generation',
                description: 'Generate professional cover letters automatically.',
              },
              {
                icon: '🎯',
                title: 'Interview Prep',
                description: 'Get interview questions and preparation tips.',
              },
              {
                icon: '📈',
                title: 'Career Roadmap',
                description: 'Personalized career growth guidance.',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to improve your resume?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of job seekers who are getting hired faster with AI Resume Pro.</p>
          <Button size="lg" variant="primary">
            Start Analyzing Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
