"""Job Description Analyzer Service."""

import re
import json
from typing import Dict, Any, List


class JobDescriptionAnalyzer:
    """Analyze job descriptions and extract requirements."""

    @staticmethod
    def extract_skills_from_job_desc(job_desc: str) -> List[str]:
        """Extract skills from job description."""
        common_skills = {
            "python", "java", "javascript", "typescript", "csharp", "cpp", "c++",
            "go", "rust", "php", "ruby", "kotlin", "swift", "objective-c",
            "react", "angular", "vue", "nodejs", "express", "django", "flask",
            "fastapi", "spring", "dotnet", ".net", "docker", "kubernetes", "aws",
            "gcp", "azure", "postgresql", "mysql", "mongodb", "redis", "elasticsearch",
            "sql", "nosql", "git", "jenkins", "gitlab", "github", "bitbucket",
            "html", "css", "scss", "sass", "tailwind", "bootstrap", "webpack",
            "rest", "graphql", "api", "microservices", "architecture", "design patterns",
            "agile", "scrum", "linux", "unix", "windows", "mac", "terraform",
            "ansible", "jenkins", "ci/cd", "devops", "machine learning", "ai", "nlp",
            "deep learning", "tensorflow", "pytorch", "scikit-learn", "pandas", "numpy",
            "excel", "tableau", "power bi", "salesforce", "sap", "oracle"
        }

        job_desc_lower = job_desc.lower()
        found_skills = []

        for skill in common_skills:
            if re.search(r"\b" + skill + r"\b", job_desc_lower):
                found_skills.append(skill)

        return list(set(found_skills))

    @staticmethod
    def extract_keywords(job_desc: str) -> List[str]:
        """Extract important keywords from job description."""
        # Remove common words
        stop_words = {
            "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
            "of", "with", "by", "from", "as", "is", "are", "be", "have", "has",
            "will", "would", "could", "should", "may", "must", "can", "we", "you",
            "your", "our", "their", "this", "that", "these", "those", "who", "which"
        }

        # Extract meaningful words
        words = re.findall(r"\b[a-z]{4,}\b", job_desc.lower())
        keywords = [word for word in set(words) if word not in stop_words]

        # Sort by frequency
        keyword_freq = {}
        for word in keywords:
            keyword_freq[word] = job_desc.lower().count(word)

        sorted_keywords = sorted(keyword_freq.items(), key=lambda x: x[1], reverse=True)
        return [word for word, freq in sorted_keywords[:20]]

    @staticmethod
    def extract_experience_requirement(job_desc: str) -> int:
        """Extract required years of experience."""
        patterns = [
            r"(\d+)\+?\s*(?:years?|yrs?)\s*(?:of)?\s*(?:experience|exp)",
            r"(?:experience|exp)[:\s]+(\d+)\+?\s*(?:years?|yrs?)",
        ]

        for pattern in patterns:
            match = re.search(pattern, job_desc, re.IGNORECASE)
            if match:
                return int(match.group(1))

        return 0

    @staticmethod
    def extract_education_requirement(job_desc: str) -> List[str]:
        """Extract education requirements."""
        education_keywords = {
            "bachelor": "Bachelor's degree",
            "master": "Master's degree",
            "phd": "PhD",
            "b.tech": "B.Tech",
            "m.tech": "M.Tech",
            "bca": "BCA",
            "mca": "MCA",
            "b.s": "B.S.",
            "m.s": "M.S.",
            "diploma": "Diploma",
        }

        found_education = []
        job_desc_lower = job_desc.lower()

        for keyword, full_name in education_keywords.items():
            if keyword in job_desc_lower:
                found_education.append(full_name)

        return found_education if found_education else ["Not specified"]

    @staticmethod
    def analyze_job_description(job_desc: str, title: str = "", company: str = "") -> Dict[str, Any]:
        """Analyze job description and extract all information."""
        analysis = {
            "title": title,
            "company": company,
            "skills": JobDescriptionAnalyzer.extract_skills_from_job_desc(job_desc),
            "keywords": JobDescriptionAnalyzer.extract_keywords(job_desc),
            "required_experience_years": JobDescriptionAnalyzer.extract_experience_requirement(job_desc),
            "required_education": JobDescriptionAnalyzer.extract_education_requirement(job_desc),
            "description_length": len(job_desc),
            "has_salary_info": bool(re.search(r"\$?\d{2,}k?", job_desc, re.IGNORECASE)),
        }

        return analysis


class ResumeJobMatcher:
    """Match resume with job description."""

    @staticmethod
    def calculate_skill_match(resume_skills: List[str], job_skills: List[str]) -> Dict[str, Any]:
        """Calculate skill match percentage."""
        resume_skills_set = set(skill.lower() for skill in resume_skills)
        job_skills_set = set(skill.lower() for skill in job_skills)

        if not job_skills_set:
            return {
                "match_percentage": 0,
                "matching_skills": [],
                "missing_skills": [],
            }

        matching_skills = list(resume_skills_set & job_skills_set)
        missing_skills = list(job_skills_set - resume_skills_set)

        match_percentage = (len(matching_skills) / len(job_skills_set)) * 100

        return {
            "match_percentage": round(match_percentage, 2),
            "matching_skills": matching_skills,
            "missing_skills": missing_skills,
            "matched_count": len(matching_skills),
            "total_required": len(job_skills_set),
        }

    @staticmethod
    def calculate_keyword_match(resume_text: str, job_keywords: List[str]) -> Dict[str, Any]:
        """Calculate keyword match percentage."""
        resume_text_lower = resume_text.lower()
        
        found_keywords = []
        missing_keywords = []

        for keyword in job_keywords:
            if keyword.lower() in resume_text_lower:
                found_keywords.append(keyword)
            else:
                missing_keywords.append(keyword)

        match_percentage = (len(found_keywords) / len(job_keywords)) * 100 if job_keywords else 0

        return {
            "match_percentage": round(match_percentage, 2),
            "found_keywords": found_keywords,
            "missing_keywords": missing_keywords,
        }

    @staticmethod
    def calculate_experience_match(resume_exp: List[Dict[str, Any]], required_years: int) -> Dict[str, Any]:
        """Calculate experience match."""
        total_years = len(resume_exp)  # Simplified: count number of jobs
        
        match_status = "Exceeds" if total_years > required_years else "Meets" if total_years >= required_years else "Below"

        return {
            "required_years": required_years,
            "resume_years": total_years,
            "status": match_status,
            "percentage": min(100, (total_years / max(required_years, 1)) * 100),
        }

    @staticmethod
    def calculate_education_match(resume_education: List[Dict[str, Any]], job_education: List[str]) -> Dict[str, Any]:
        """Calculate education match."""
        resume_edu_str = " ".join([edu.get("degree", "") for edu in resume_education]).lower()
        
        matches = 0
        for job_edu in job_education:
            if job_edu.lower() in resume_edu_str:
                matches += 1

        match_percentage = (matches / len(job_education)) * 100 if job_education else 100

        return {
            "match_percentage": round(match_percentage, 2),
            "status": "Meets" if match_percentage >= 80 else "Partial" if match_percentage >= 50 else "Below",
        }

    @staticmethod
    def calculate_overall_fit(skill_match: float, keyword_match: float, 
                            experience_match: float, education_match: float) -> float:
        """Calculate overall fit percentage."""
        weights = {
            "skills": 0.35,
            "keywords": 0.25,
            "experience": 0.25,
            "education": 0.15,
        }

        overall = (
            skill_match * weights["skills"] +
            keyword_match * weights["keywords"] +
            experience_match * weights["experience"] +
            education_match * weights["education"]
        )

        return round(overall, 2)

    @staticmethod
    def match_resume_with_job(parsed_resume: Dict[str, Any], job_analysis: Dict[str, Any]) -> Dict[str, Any]:
        """Match resume with job description."""
        # Extract text from parsed resume for keyword matching
        resume_text = " ".join([
            parsed_resume.get("name", ""),
            " ".join(parsed_resume.get("skills", [])),
            " ".join([f"{e.get('company', '')} {e.get('role', '')}" for e in parsed_resume.get("experience", [])]),
        ])

        # Calculate various match metrics
        skill_match = ResumeJobMatcher.calculate_skill_match(
            parsed_resume.get("skills", []),
            job_analysis.get("skills", [])
        )

        keyword_match = ResumeJobMatcher.calculate_keyword_match(
            resume_text,
            job_analysis.get("keywords", [])
        )

        experience_match = ResumeJobMatcher.calculate_experience_match(
            parsed_resume.get("experience", []),
            job_analysis.get("required_experience_years", 0)
        )

        education_match = ResumeJobMatcher.calculate_education_match(
            parsed_resume.get("education", []),
            job_analysis.get("required_education", [])
        )

        overall_fit = ResumeJobMatcher.calculate_overall_fit(
            skill_match["match_percentage"],
            keyword_match["match_percentage"],
            experience_match["percentage"],
            education_match["match_percentage"]
        )

        return {
            "skill_match": skill_match,
            "keyword_match": keyword_match,
            "experience_match": experience_match,
            "education_match": education_match,
            "overall_fit_percentage": overall_fit,
            "fit_status": "Excellent" if overall_fit >= 80 else "Good" if overall_fit >= 60 else "Fair" if overall_fit >= 40 else "Poor",
        }
