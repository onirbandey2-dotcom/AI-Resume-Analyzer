import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/services/api';
import { Resume, TokenResponse, User } from '@/types';

// Auth hooks
export const useLogin = () => {
  return useMutation<TokenResponse, Error, { email: string; password: string }>({
    mutationFn: (data) => apiClient.login(data),
  });
};

export const useSignup = () => {
  const queryClient = useQueryClient();
  return useMutation<TokenResponse, Error, { email: string; username: string; password: string; full_name?: string }>({
    mutationFn: (data) => apiClient.signup(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', 'current'] });
    },
  });
};

export const useCurrentUser = () => {
  return useQuery<User>({
    queryKey: ['user', 'current'],
    queryFn: () => apiClient.getCurrentUser(),
    enabled: !!localStorage.getItem('access_token'),
  });
};

// Resume hooks
export const useUploadResume = () => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, File>({
    mutationFn: (file) => apiClient.uploadResume(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });
};

export const useResumes = (skip = 0, limit = 10) => {
  return useQuery<Resume[]>({
    queryKey: ['resumes', skip, limit],
    queryFn: () => apiClient.getResumes(skip, limit) as Promise<Resume[]>,
  });
};

export const useResumeDetail = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['resume', resumeId],
    queryFn: () => apiClient.getResumeDetail(resumeId!),
    enabled: !!resumeId,
  });
};

export const useDeleteResume = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (resumeId) => apiClient.deleteResume(resumeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });
};

export const useATSAnalysis = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['ats', resumeId],
    queryFn: () => apiClient.getATSAnalysis(resumeId!),
    enabled: !!resumeId,
  });
};

// Job hooks
export const useAnalyzeJobDescription = () => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, { title: string; company: string; description: string }>({
    mutationFn: (data) =>
      apiClient.analyzeJobDescription(data.title, data.company, data.description),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
    },
  });
};

export const useJobDescriptions = (skip = 0, limit = 10) => {
  return useQuery<any[]>({
    queryKey: ['jobs', skip, limit],
    queryFn: () => apiClient.getJobDescriptions(skip, limit) as Promise<any[]>,
  });
};

export const useMatchResumeWithJob = () => {
  return useMutation<any, Error, { resume_id: number; job_description: any }>({
    mutationFn: ({ resume_id, job_description }) =>
      apiClient.matchResumeWithJob(resume_id, job_description),
  });
};

// AI hooks
export const useSuggestions = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['suggestions', resumeId],
    queryFn: () => apiClient.getSuggestions(resumeId!),
    enabled: !!resumeId,
  });
};

export const useInterviewPrep = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['interview-prep', resumeId],
    queryFn: () => apiClient.getInterviewPrep(resumeId!),
    enabled: !!resumeId,
  });
};

export const useCareerRoadmap = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['career-roadmap', resumeId],
    queryFn: () => apiClient.getCareerRoadmap(resumeId!),
    enabled: !!resumeId,
  });
};

export const useGenerateCoverLetter = () => {
  return useMutation<any, Error, { resumeId: number; jobId: number; companyName: string; role: string }>({
    mutationFn: (data) =>
      apiClient.generateCoverLetter(data.resumeId, data.jobId, data.companyName, data.role),
  });
};

export const useStrengthsWeaknesses = (resumeId: number | null) => {
  return useQuery<any>({
    queryKey: ['strengths-weaknesses', resumeId],
    queryFn: () => apiClient.analyzeStrengthsWeaknesses(resumeId!),
    enabled: !!resumeId,
  });
};

