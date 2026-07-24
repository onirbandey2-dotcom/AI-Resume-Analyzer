"""ATS Scoring Engine."""

from typing import Dict, Any, List
import re


class ATSScorer:
    """ATS Scoring engine for calculating resume ATS score."""

    # Scoring weights
    WEIGHTS = {
        "formatting": 0.15,
        "skills": 0.20,
        "experience": 0.20,
        "projects": 0.15,
        "education": 0.15,
        "contact_info": 0.10,
        "readability": 0.05,
    }

    @staticmethod
    def score_formatting(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score resume formatting (0-20)."""
        score = 0
        max_score = 20
        details = []

        # Check if basic sections are present
        if parsed_data.get("name"):
            score += 2
        else:
            details.append("Missing name")

        if parsed_data.get("email") and parsed_data.get("phone"):
            score += 3
        else:
            details.append("Missing contact information")

        if parsed_data.get("linkedin") or parsed_data.get("github"):
            score += 3
        else:
            details.append("Missing professional links")

        if parsed_data.get("education"):
            score += 4
        else:
            details.append("Missing education section")

        if parsed_data.get("skills"):
            score += 4
        else:
            details.append("Missing skills section")

        if parsed_data.get("experience"):
            score += 4
        else:
            details.append("Missing experience section")

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details
        }

    @staticmethod
    def score_skills(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score skills section (0-20)."""
        score = 0
        max_score = 20
        details = []

        skills = parsed_data.get("skills", [])
        num_skills = len(skills)

        # Check number of skills
        if num_skills >= 15:
            score += 8
        elif num_skills >= 10:
            score += 6
        elif num_skills >= 5:
            score += 4
        else:
            details.append(f"Low number of skills ({num_skills})")

        # Check for technical skills
        technical_keywords = ["python", "java", "javascript", "sql", "aws", "docker", "react", "node"]
        technical_count = sum(1 for skill in skills if any(keyword in skill.lower() for keyword in technical_keywords))

        if technical_count >= 5:
            score += 6
        elif technical_count >= 3:
            score += 4
        else:
            details.append("Limited technical skills")

        # Check for soft skills
        soft_keywords = ["leadership", "communication", "teamwork", "problem solving", "agile", "management"]
        soft_count = sum(1 for skill in skills if any(keyword in skill.lower() for keyword in soft_keywords))

        if soft_count >= 3:
            score += 4
        elif soft_count >= 1:
            score += 2
        else:
            details.append("Missing soft skills")

        # Check for industry-specific keywords
        if soft_count > 0 and technical_count > 0:
            score += 2

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details,
            "skill_count": num_skills
        }

    @staticmethod
    def score_experience(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score experience section (0-20)."""
        score = 0
        max_score = 20
        details = []

        experience = parsed_data.get("experience", [])
        num_experiences = len(experience)

        # Check number of experiences
        if num_experiences >= 3:
            score += 8
        elif num_experiences == 2:
            score += 5
        elif num_experiences == 1:
            score += 3
        else:
            details.append("No experience listed")

        # Check for company names
        companies_with_names = sum(1 for exp in experience if exp.get("company") and exp["company"] != "Not specified")
        if companies_with_names == num_experiences:
            score += 4
        else:
            details.append("Some experiences missing company names")

        # Check for duration
        companies_with_duration = sum(1 for exp in experience if exp.get("duration") and exp["duration"] != "Not specified")
        if companies_with_duration == num_experiences:
            score += 4
        else:
            details.append("Some experiences missing duration")

        # Check for roles/positions
        companies_with_role = sum(1 for exp in experience if exp.get("role") and exp["role"] != "Not specified")
        if companies_with_role >= num_experiences * 0.8:
            score += 4
        else:
            details.append("Some experiences missing role/position")

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details,
            "experience_count": num_experiences
        }

    @staticmethod
    def score_projects(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score projects section (0-20)."""
        score = 0
        max_score = 20
        details = []

        projects = parsed_data.get("projects", [])
        num_projects = len(projects)

        if num_projects == 0:
            score = 5
            details.append("No projects listed")
        elif num_projects == 1:
            score = 10
            details.append("Only one project listed")
        elif num_projects >= 2:
            score = 15
        
        if num_projects >= 3:
            score = 20

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details,
            "project_count": num_projects
        }

    @staticmethod
    def score_education(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score education section (0-20)."""
        score = 0
        max_score = 20
        details = []

        education = parsed_data.get("education", [])
        num_education = len(education)

        if num_education == 0:
            score = 0
            details.append("No education listed")
        else:
            score += 10

        # Check for degree information
        degrees_with_info = sum(1 for edu in education 
                                if edu.get("degree") and edu["degree"] != "Not specified")
        if degrees_with_info == num_education:
            score += 4
        else:
            details.append("Some education entries missing degree information")

        # Check for institution information
        institutions_with_info = sum(1 for edu in education 
                                     if edu.get("institution") and edu["institution"] != "Not specified")
        if institutions_with_info == num_education:
            score += 4
        else:
            details.append("Some education entries missing institution")

        # Check for years
        education_with_years = sum(1 for edu in education if edu.get("years"))
        if education_with_years == num_education:
            score += 2
        else:
            details.append("Some education entries missing graduation years")

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details,
            "education_count": num_education
        }

    @staticmethod
    def score_contact_info(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score contact information (0-10)."""
        score = 0
        max_score = 10
        details = []

        if parsed_data.get("email"):
            score += 3
        else:
            details.append("Missing email")

        if parsed_data.get("phone"):
            score += 3
        else:
            details.append("Missing phone number")

        if parsed_data.get("linkedin"):
            score += 2
        else:
            details.append("Missing LinkedIn")

        if parsed_data.get("github"):
            score += 1
        else:
            details.append("Missing GitHub")

        if parsed_data.get("portfolio"):
            score += 1
        else:
            details.append("Missing portfolio/website")

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details
        }

    @staticmethod
    def score_readability(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Score readability (0-5)."""
        score = 0
        max_score = 5
        details = []

        # Check for clear structure
        has_sections = (
            parsed_data.get("education") and 
            parsed_data.get("experience") and 
            parsed_data.get("skills")
        )

        if has_sections:
            score += 3
        else:
            details.append("Unclear structure")

        # Check for variety in content
        skills_count = len(parsed_data.get("skills", []))
        experience_count = len(parsed_data.get("experience", []))

        if skills_count > 5 and experience_count > 0:
            score += 2
        else:
            details.append("Limited variety in content")

        return {
            "score": min(score, max_score),
            "max_score": max_score,
            "details": details
        }

    @staticmethod
    def calculate_ats_score(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """Calculate overall ATS score (0-100)."""
        scores = {
            "formatting": ATSScorer.score_formatting(parsed_data),
            "skills": ATSScorer.score_skills(parsed_data),
            "experience": ATSScorer.score_experience(parsed_data),
            "projects": ATSScorer.score_projects(parsed_data),
            "education": ATSScorer.score_education(parsed_data),
            "contact_info": ATSScorer.score_contact_info(parsed_data),
            "readability": ATSScorer.score_readability(parsed_data),
        }

        # Calculate weighted total
        total_score = 0
        total_max = 0

        for category, data in scores.items():
            weight = ATSScorer.WEIGHTS.get(category, 0)
            max_score = data["max_score"]
            score = data["score"]
            
            total_score += (score / max_score) * weight * 100
            total_max += weight * 100

        final_score = round((total_score / total_max * 100) if total_max > 0 else 0, 2)

        # Normalize to 0-100
        final_score = min(100, max(0, final_score))

        return {
            "ats_score": final_score,
            "details": scores,
            "strengths": ATSScorer.get_strengths(scores),
            "weaknesses": ATSScorer.get_weaknesses(scores),
        }

    @staticmethod
    def get_strengths(scores: Dict[str, Any]) -> List[str]:
        """Get resume strengths based on scores."""
        strengths = []

        for category, data in scores.items():
            score = data["score"]
            max_score = data["max_score"]
            percentage = (score / max_score * 100) if max_score > 0 else 0

            if percentage >= 80:
                strength_messages = {
                    "formatting": "Excellent resume formatting and structure",
                    "skills": "Strong technical and soft skills listed",
                    "experience": "Comprehensive professional experience",
                    "projects": "Good project portfolio",
                    "education": "Complete education information",
                    "contact_info": "All contact information properly provided",
                    "readability": "Excellent readability and organization",
                }
                if category in strength_messages:
                    strengths.append(strength_messages[category])

        return strengths

    @staticmethod
    def get_weaknesses(scores: Dict[str, Any]) -> List[str]:
        """Get resume weaknesses based on scores."""
        weaknesses = []

        for category, data in scores.items():
            score = data["score"]
            max_score = data["max_score"]
            percentage = (score / max_score * 100) if max_score > 0 else 0

            if percentage < 50:
                if data["details"]:
                    weaknesses.extend(data["details"])

        return weaknesses
