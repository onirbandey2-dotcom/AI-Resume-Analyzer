import axios, { AxiosInstance } from 'axios';
import { User, LoginRequest, SignupRequest, TokenResponse } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

class APIClient {
  private axiosInstance: AxiosInstance;
  private accessToken: string | null = null;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.loadTokenFromStorage();
    this.setupInterceptors();
  }

  private loadTokenFromStorage() {
    const token = localStorage.getItem('access_token');
    if (token) {
      this.accessToken = token;
      this.updateAuthHeader(token);
    }
  }

  private setupInterceptors() {
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private updateAuthHeader(token: string) {
    this.axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  setAccessToken(token: string) {
    this.accessToken = token;
    this.updateAuthHeader(token);
    localStorage.setItem('access_token', token);
  }

  // Auth endpoints
  async signup(data: SignupRequest): Promise<TokenResponse> {
    const response = await this.axiosInstance.post<TokenResponse>('/auth/signup', data);
    this.setAccessToken(response.data.access_token);
    return response.data;
  }

  async login(data: LoginRequest): Promise<TokenResponse> {
    const response = await this.axiosInstance.post<TokenResponse>('/auth/login', data);
    this.setAccessToken(response.data.access_token);
    return response.data;
  }

  async logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    this.accessToken = null;
    delete this.axiosInstance.defaults.headers.common['Authorization'];
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.axiosInstance.get<User>('/auth/me');
    return response.data;
  }

  async changePassword(oldPassword: string, newPassword: string) {
    await this.axiosInstance.post('/auth/change-password', {
      old_password: oldPassword,
      new_password: newPassword,
    });
  }

  // Resume endpoints
  async uploadResume(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    const response = await this.axiosInstance.post('/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async getResumes(skip = 0, limit = 10) {
    const response = await this.axiosInstance.get('/resumes/', {
      params: { skip, limit },
    });
    return response.data;
  }

  async getResumeDetail(resumeId: number) {
    const response = await this.axiosInstance.get(`/resumes/${resumeId}`);
    return response.data;
  }

  async deleteResume(resumeId: number) {
    await this.axiosInstance.delete(`/resumes/${resumeId}`);
  }

  async getATSAnalysis(resumeId: number) {
    const response = await this.axiosInstance.get(`/resumes/${resumeId}/ats-analysis`);
    return response.data;
  }

  // Job endpoints
  async analyzeJobDescription(title: string, company: string, description: string) {
    const response = await this.axiosInstance.post('/jobs/analyze', {
      title,
      company,
      description,
    });
    return response.data;
  }

  async getJobDescriptions(skip = 0, limit = 10) {
    const response = await this.axiosInstance.get('/jobs/', {
      params: { skip, limit },
    });
    return response.data;
  }

  async deleteJobDescription(jobId: number) {
    await this.axiosInstance.delete(`/jobs/${jobId}`);
  }

  async matchResumeWithJob(resumeId: number, jobId: number) {
    const response = await this.axiosInstance.post('/jobs/match', {
      resume_id: resumeId,
      job_id: jobId,
    });
    return response.data;
  }

  // AI endpoints
  async getSuggestions(resumeId: number) {
    const response = await this.axiosInstance.post('/ai/suggestions', {
      resume_id: resumeId,
    });
    return response.data;
  }

  async getInterviewPrep(resumeId: number) {
    const response = await this.axiosInstance.post('/ai/interview-prep', {
      resume_id: resumeId,
    });
    return response.data;
  }

  async getCareerRoadmap(resumeId: number) {
    const response = await this.axiosInstance.post('/ai/career-roadmap', {
      resume_id: resumeId,
    });
    return response.data;
  }

  async generateCoverLetter(resumeId: number, jobId: number, companyName: string, role: string) {
    const response = await this.axiosInstance.post('/ai/cover-letter', {
      resume_id: resumeId,
      job_id: jobId,
      company_name: companyName,
      role,
    });
    return response.data;
  }

  async analyzeStrengthsWeaknesses(resumeId: number) {
    const response = await this.axiosInstance.post('/ai/strengths-weaknesses', {
      resume_id: resumeId,
    });
    return response.data;
  }
}

export const apiClient = new APIClient();
