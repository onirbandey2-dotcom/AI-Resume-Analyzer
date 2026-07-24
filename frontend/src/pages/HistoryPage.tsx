import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResumes, useDeleteResume } from '@/hooks/useApi';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Loading } from '@/components/Loading';
import { Badge } from '@/components/Badge';
import { Modal } from '@/components/Modal';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: resumes, isLoading } = useResumes(0, 100);
  const deleteResume = useDeleteResume();
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; resumeId: number | null }>({
    isOpen: false,
    resumeId: null,
  });

  const handleDelete = async () => {
    if (deleteModal.resumeId) {
      try {
        await deleteResume.mutateAsync(deleteModal.resumeId);
        setDeleteModal({ isOpen: false, resumeId: null });
      } catch (error: any) {
        console.error('Delete failed:', error);
      }
    }
  };

  if (isLoading) {
    return <Loading fullscreen message="Loading history..." />;
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">History</h1>
              <p className="text-slate-600 dark:text-slate-400">
                View and manage your uploaded resumes
              </p>
            </div>
            <Button onClick={() => navigate('/upload')}>Upload New Resume</Button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card>
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  placeholder="Search resumes..."
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-800"
                />
              </div>
              <select className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-800">
                <option value="all">All Types</option>
                <option value="pdf">PDF</option>
                <option value="docx">DOCX</option>
              </select>
              <select className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-slate-800">
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Score</option>
                <option value="lowest">Lowest Score</option>
              </select>
            </div>
          </Card>
        </motion.div>

        {/* Resume List */}
        {resumes && resumes.length > 0 ? (
          <div className="space-y-4">
            {resumes.map((resume: any, index: number) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hoverable>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">📄</span>
                        <h3 className="font-semibold truncate">{resume.original_filename}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                        <span>Uploaded: {new Date(resume.created_at).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>Type: {resume.file_type?.toUpperCase() || 'Unknown'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {resume.ats_score && (
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary-500">{resume.ats_score}</div>
                          <p className="text-xs text-slate-500">ATS Score</p>
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => navigate(`/resume/${resume.id}/analysis`)}
                        >
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => setDeleteModal({ isOpen: true, resumeId: resume.id })}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📂</div>
              <h3 className="text-xl font-bold mb-2">No Resumes Yet</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">
                Upload your first resume to get started with ATS analysis
              </p>
              <Button onClick={() => navigate('/upload')}>Upload Resume</Button>
            </div>
          </Card>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, resumeId: null })}
        title="Delete Resume"
        size="sm"
      >
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Are you sure you want to delete this resume? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button
            variant="outline"
            onClick={() => setDeleteModal({ isOpen: false, resumeId: null })}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDelete}
            loading={deleteResume.isPending}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default HistoryPage;

