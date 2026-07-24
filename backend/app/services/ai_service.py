"""AI Service using Gemini API."""

import json
from typing import Dict, Any, List, Optional
import google.generativeai as genai
from ..core.config import get_settings

settings = get_settings()


class AIService:
    """AI Service for resume analysis and content generation."""

    def __init__(self):
        """Initialize AI service."""
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-pro')
        else:
            self.model = None

    def generate_resume_summary(self, parsed_data: Dict[str, Any]) -> str:
        """Generate AI summary of resume."""
        if not self.model:
            return self._generate_summary_fallback(parsed_data)

        try:
            prompt = f"""
            Based on the following resume data, generate a professional and concise summary (2-3 sentences):
            
            Name: {parsed_data.get('name', 'Not provided')}
            Email: {parsed_data.get('email', 'Not provided')}
            Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            Education: {json.dumps(parsed_data.get('education', []))}
            
            Provide only the summary, no additional text.
            """

            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return self._generate_summary_fallback(parsed_data)

    def _generate_summary_fallback(self, parsed_data: Dict[str, Any]) -> str:
        """Fallback summary generation without API."""
        name = parsed_data.get('name', 'Professional')
        skills = parsed_data.get('skills', [])
        experience = parsed_data.get('experience', [])

        skills_str = ', '.join(skills[:5]) if skills else "Various technical skills"
        exp_count = len(experience)

        return f"{name} is a professional with {exp_count} year(s) of experience in {skills_str}. Dedicated to continuous learning and delivering quality work."

    def analyze_resume_strengths_and_weaknesses(self, parsed_data: Dict[str, Any]) -> Dict[str, List[str]]:
        """Analyze resume strengths and weaknesses."""
        if not self.model:
            return self._analyze_fallback(parsed_data)

        try:
            prompt = f"""
            Analyze the following resume and provide:
            1. 3-4 main strengths
            2. 3-4 areas for improvement
            
            Resume Data:
            Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            Education: {json.dumps(parsed_data.get('education', []))}
            
            Format response as JSON:
            {{
                "strengths": ["strength1", "strength2", ...],
                "weaknesses": ["weakness1", "weakness2", ...]
            }}
            """

            response = self.model.generate_content(prompt)
            try:
                result = json.loads(response.text)
                return result
            except:
                return self._analyze_fallback(parsed_data)
        except Exception as e:
            return self._analyze_fallback(parsed_data)

    def _analyze_fallback(self, parsed_data: Dict[str, Any]) -> Dict[str, List[str]]:
        """Fallback analysis."""
        strengths = ["Clear professional experience", "Relevant technical skills", "Good educational background"]
        weaknesses = ["Add more project examples", "Include metrics in achievements", "Strengthen action verbs"]
        return {"strengths": strengths, "weaknesses": weaknesses}

    def generate_suggestions(self, parsed_data: Dict[str, Any], job_desc: Optional[str] = None) -> Dict[str, Any]:
        """Generate professional suggestions for resume improvement."""
        if not self.model:
            return self._suggestions_fallback()

        try:
            prompt = f"""
            Based on this resume, provide professional improvement suggestions:
            
            Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            
            {f'Job Description: {job_desc}' if job_desc else ''}
            
            Provide suggestions in JSON format:
            {{
                "professional_suggestions": ["suggestion1", "suggestion2", ...],
                "action_verbs": ["verb1", "verb2", ...],
                "technical_skills_to_add": ["skill1", "skill2", ...],
                "soft_skills_to_highlight": ["skill1", "skill2", ...]
            }}
            """

            response = self.model.generate_content(prompt)
            try:
                return json.loads(response.text)
            except:
                return self._suggestions_fallback()
        except Exception as e:
            return self._suggestions_fallback()

    def _suggestions_fallback(self) -> Dict[str, Any]:
        """Fallback suggestions."""
        return {
            "professional_suggestions": [
                "Add quantifiable metrics to your achievements",
                "Include specific technologies and tools used",
                "Highlight leadership and collaboration skills"
            ],
            "action_verbs": ["Developed", "Implemented", "Led", "Designed", "Optimized"],
            "technical_skills_to_add": ["Cloud technologies", "DevOps", "Data analytics"],
            "soft_skills_to_highlight": ["Leadership", "Problem-solving", "Communication"]
        }

    def generate_interview_questions(self, parsed_data: Dict[str, Any]) -> Dict[str, List[Dict[str, str]]]:
        """Generate interview questions based on resume."""
        if not self.model:
            return self._interview_fallback()

        try:
            prompt = f"""
            Based on this resume, generate interview preparation questions:
            
            Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            
            Provide 5 questions for each category in JSON format:
            {{
                "hr_questions": [
                    {{"question": "...", "tips": "..."}},
                    ...
                ],
                "technical_questions": [
                    {{"question": "...", "tips": "..."}},
                    ...
                ],
                "project_questions": [
                    {{"question": "...", "tips": "..."}},
                    ...
                ]
            }}
            """

            response = self.model.generate_content(prompt)
            try:
                return json.loads(response.text)
            except:
                return self._interview_fallback()
        except Exception as e:
            return self._interview_fallback()

    def _interview_fallback(self) -> Dict[str, List[Dict[str, str]]]:
        """Fallback interview questions."""
        return {
            "hr_questions": [
                {"question": "Tell me about yourself", "tips": "Provide a brief, professional overview"},
                {"question": "Why did you leave your last job?", "tips": "Focus on growth and learning"},
            ],
            "technical_questions": [
                {"question": "Explain your technical expertise", "tips": "Discuss specific technologies and projects"},
            ],
            "project_questions": [
                {"question": "Describe your most challenging project", "tips": "Discuss the problem, solution, and outcome"},
            ]
        }

    def generate_cover_letter(self, parsed_data: Dict[str, Any], job_desc: str, company: str, role: str) -> str:
        """Generate professional cover letter."""
        if not self.model:
            return self._cover_letter_fallback(parsed_data, company, role)

        try:
            prompt = f"""
            Generate a professional cover letter for:
            
            Candidate: {parsed_data.get('name', 'Candidate')}
            Email: {parsed_data.get('email', '')}
            Phone: {parsed_data.get('phone', '')}
            
            Company: {company}
            Position: {role}
            
            Job Description: {job_desc}
            
            Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            
            Generate a compelling cover letter (4-5 paragraphs).
            """

            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return self._cover_letter_fallback(parsed_data, company, role)

    def _cover_letter_fallback(self, parsed_data: Dict[str, Any], company: str, role: str) -> str:
        """Fallback cover letter generation."""
        name = parsed_data.get('name', 'Applicant')
        return f"""
Dear Hiring Manager,

I am writing to express my strong interest in the {role} position at {company}. With my strong background in relevant technologies and proven track record of delivering quality solutions, I am confident in my ability to contribute effectively to your team.

Throughout my career, I have demonstrated proficiency in the technical skills required for this role and have successfully delivered multiple projects. My experience has equipped me with the ability to work collaboratively with diverse teams while maintaining focus on project objectives.

I am particularly drawn to {company} because of your company's commitment to innovation and excellence. I am excited about the opportunity to contribute my skills and passion to your organization.

Thank you for considering my application. I look forward to discussing how my experience and skills align with your team's needs.

Sincerely,
{name}
        """

    def generate_career_roadmap(self, parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Generate career roadmap based on current skills."""
        if not self.model:
            return self._career_roadmap_fallback(parsed_data)

        try:
            prompt = f"""
            Based on this professional profile, generate a career roadmap:
            
            Current Skills: {', '.join(parsed_data.get('skills', []))}
            Experience: {json.dumps(parsed_data.get('experience', []))}
            
            Provide in JSON format:
            {{
                "current_role_assessment": "...",
                "next_career_steps": ["step1", "step2", ...],
                "required_skills": ["skill1", "skill2", ...],
                "recommended_certifications": ["cert1", "cert2", ...],
                "suggested_projects": ["project1", "project2", ...],
                "timeline_months": 12,
                "salary_growth_potential": "..."
            }}
            """

            response = self.model.generate_content(prompt)
            try:
                return json.loads(response.text)
            except:
                return self._career_roadmap_fallback(parsed_data)
        except Exception as e:
            return self._career_roadmap_fallback(parsed_data)

    def _career_roadmap_fallback(self, parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Fallback career roadmap."""
        return {
            "current_role_assessment": "Mid-level professional with growing expertise",
            "next_career_steps": ["Specialize in a niche area", "Take on leadership roles", "Build a personal brand"],
            "required_skills": ["Advanced system design", "Leadership", "Cloud architecture"],
            "recommended_certifications": ["Cloud certifications", "Leadership courses"],
            "suggested_projects": ["Open source contribution", "Personal project"],
            "timeline_months": 12,
            "salary_growth_potential": "25-40% with right skills and certifications"
        }
