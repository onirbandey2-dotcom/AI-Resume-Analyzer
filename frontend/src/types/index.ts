/**
 * User types
 */
export interface User {
  id: number;
  email: string;
  username: string;
  full_name?: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  username: string;
  password: string;
  full_name?: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

/**
 * Resume types
 */
export interface Resume {
  id: number;
  user_id: number;
  filename: string;
  original_filename: string;
  file_type: string;
  ats_score: number;
  summary?: string;
  created_at: string;
  updated_at: string;
}

export interface ResumeDetail extends Resume {
  parsed_data?: ParsedResume;
  ats_details?: ATSDetails;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string[];
}

export interface ParsedResume {
  name?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  skills: string[];
  education: Education[];
  experience: Experience[];
  projects?: Project[];
  certifications?: Certification[];
  achievements?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  years?: string[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
}

export interface Project {
  name: string;
  description: string;
  technologies?: string[];
  link?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
}

/**
 * ATS Analysis types
 */
export interface ATSAnalysis {
  resume_id: number;
  ats_score: number;
  scoring_breakdown: ATSDetails;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface ATSDetails {
  formatting: ScoreDetail;
  skills: ScoreDetail;
  experience: ScoreDetail;
  projects: ScoreDetail;
  education: ScoreDetail;
  contact_info: ScoreDetail;
  readability: ScoreDetail;
  total_score: number;
}

export interface ScoreDetail {
  score: number;
  max_score: number;
  details?: string[];
}

/**
 * Job Description types
 */
export interface JobDescription {
  id: number;
  title: string;
  company?: string;
  created_at: string;
}

export interface JobAnalysis {
  title: string;
  company?: string;
  skills: string[];
  keywords: string[];
  required_experience_years: number;
  required_education: string[];
}

/**
 * Job Match types
 */
export interface JobMatch {
  skill_match: SkillMatch;
  keyword_match: KeywordMatch;
  experience_match: ExperienceMatch;
  education_match: EducationMatch;
  overall_fit_percentage: number;
  fit_status: 'Excellent' | 'Good' | 'Fair' | 'Poor';
}

export interface SkillMatch {
  match_percentage: number;
  matching_skills: string[];
  missing_skills: string[];
}

export interface KeywordMatch {
  match_percentage: number;
  found_keywords: string[];
  missing_keywords: string[];
}

export interface ExperienceMatch {
  required_years: number;
  resume_years: number;
  status: string;
  percentage: number;
}

export interface EducationMatch {
  match_percentage: number;
  status: string;
}

/**
 * AI Features types
 */
export interface SuggestionsResponse {
  professional_suggestions: string[];
  action_verbs: string[];
  technical_skills_to_add: string[];
  soft_skills_to_highlight: string[];
}

export interface InterviewPrep {
  hr_questions: Question[];
  technical_questions: Question[];
  project_questions: Question[];
}

export interface Question {
  question: string;
  tips: string;
  sample_answer?: string;
}

export interface CareerRoadmap {
  current_role_assessment: string;
  next_career_steps: string[];
  required_skills: string[];
  recommended_certifications: string[];
  suggested_projects: string[];
  timeline_months: number;
  salary_growth_potential: string;
}

/**
 * Report types
 */
export interface Report {
  id: number;
  resume_id: number;
  job_description_id?: number;
  report_type: string;
  created_at: string;
  download_url?: string;
}

/**
 * Dashboard types
 */
export interface DashboardStats {
  total_resumes: number;
  total_reports: number;
  average_ats_score: number;
  recent_resumes: Resume[];
  recent_reports: Report[];
}
