"""Resume parser service."""

import re
import json
from typing import Dict, Any, List
from pathlib import Path


class ResumeParser:
    """Resume parser for extracting data from PDF and DOCX files."""

    @staticmethod
    def extract_text_from_pdf(file_path: str) -> str:
        """Extract text from PDF file."""
        try:
            import fitz  # PyMuPDF
            doc = fitz.open(file_path)
            text = ""
            for page_num in range(len(doc)):
                page = doc[page_num]
                text += page.get_text()
            doc.close()
            return text
        except Exception as e:
            raise Exception(f"Error extracting text from PDF: {str(e)}")

    @staticmethod
    def extract_text_from_docx(file_path: str) -> str:
        """Extract text from DOCX file."""
        try:
            from docx import Document
            doc = Document(file_path)
            text = ""
            for para in doc.paragraphs:
                text += para.text + "\n"
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        text += cell.text + " "
                    text += "\n"
            return text
        except Exception as e:
            raise Exception(f"Error extracting text from DOCX: {str(e)}")

    @staticmethod
    def extract_text(file_path: str, file_type: str) -> str:
        """Extract text from resume file."""
        if file_type.lower() == "pdf":
            return ResumeParser.extract_text_from_pdf(file_path)
        elif file_type.lower() == "docx":
            return ResumeParser.extract_text_from_docx(file_path)
        else:
            raise ValueError(f"Unsupported file type: {file_type}")

    @staticmethod
    def extract_email(text: str) -> str:
        """Extract email from text."""
        email_pattern = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
        match = re.search(email_pattern, text)
        return match.group(0) if match else ""

    @staticmethod
    def extract_phone(text: str) -> str:
        """Extract phone number from text."""
        phone_patterns = [
            r"\+?1?\s*\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})",
            r"\+91\s?(\d{5})\s?(\d{5})",
            r"\+?[0-9]{1,3}\s?[0-9]{6,14}",
        ]
        for pattern in phone_patterns:
            match = re.search(pattern, text)
            if match:
                return match.group(0)
        return ""

    @staticmethod
    def extract_linkedin(text: str) -> str:
        """Extract LinkedIn URL from text."""
        linkedin_pattern = r"(?:https?://)?(?:www\.)?linkedin\.com/in/[^\s]+"
        match = re.search(linkedin_pattern, text, re.IGNORECASE)
        return match.group(0) if match else ""

    @staticmethod
    def extract_github(text: str) -> str:
        """Extract GitHub URL from text."""
        github_pattern = r"(?:https?://)?(?:www\.)?github\.com/[^\s]+"
        match = re.search(github_pattern, text, re.IGNORECASE)
        return match.group(0) if match else ""

    @staticmethod
    def extract_portfolio(text: str) -> str:
        """Extract portfolio URL from text."""
        portfolio_pattern = r"(?:https?://)?(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}"
        matches = re.findall(portfolio_pattern, text)
        # Filter out common domains
        common_domains = ["linkedin.com", "github.com", "gmail.com", "yahoo.com"]
        for url in matches:
            if not any(domain in url.lower() for domain in common_domains):
                return url
        return ""

    @staticmethod
    def extract_name(text: str) -> str:
        """Extract name from text."""
        # Usually the name appears at the beginning
        lines = text.strip().split("\n")
        if lines:
            first_line = lines[0].strip()
            # Check if it looks like a name (no special characters)
            if len(first_line.split()) <= 4 and not any(char in first_line for char in ["@", "."]):
                return first_line
        return ""

    @staticmethod
    def extract_skills(text: str) -> List[str]:
        """Extract skills from text."""
        # Common technical skills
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
            "deep learning", "tensorflow", "pytorch", "scikit-learn", "pandas", "numpy"
        }

        text_lower = text.lower()
        found_skills = []

        for skill in common_skills:
            if re.search(r"\b" + skill + r"\b", text_lower):
                found_skills.append(skill)

        return list(set(found_skills))

    @staticmethod
    def extract_education(text: str) -> List[Dict[str, Any]]:
        """Extract education information from text."""
        education = []
        education_keywords = ["education", "academic", "degree", "bachelor", "master", "phd", "b.tech", "m.tech"]

        # Split text by sections
        sections = re.split(r"\n(?=\b(?:" + "|".join(education_keywords) + r")\b)", text, flags=re.IGNORECASE)

        for section in sections:
            if any(keyword in section.lower() for keyword in education_keywords):
                # Extract degree, institution, year
                degree_pattern = r"(Bachelor|Master|B\.Tech|M\.Tech|B\.S|M\.S|Ph\.D|BCA|MCA|BA|MA|B\.Com|M\.Com|BE)"
                degree_match = re.search(degree_pattern, section, re.IGNORECASE)

                institution_pattern = r"(?:from|at|university|college|institute|school)?\s*([A-Za-z\s&.,-]+?)(?:\(|\d{4}|$)"
                institution_match = re.search(institution_pattern, section, re.IGNORECASE)

                year_pattern = r"(\d{4})"
                year_matches = re.findall(year_pattern, section)

                education.append({
                    "degree": degree_match.group(1) if degree_match else "Not specified",
                    "institution": institution_match.group(1).strip() if institution_match else "Not specified",
                    "years": year_matches if year_matches else [],
                })

        return education if education else [{"degree": "Not specified", "institution": "Not specified", "years": []}]

    @staticmethod
    def extract_experience(text: str) -> List[Dict[str, Any]]:
        """Extract experience information from text."""
        experience = []
        experience_keywords = ["experience", "work", "employment", "professional"]

        # Split text by sections
        sections = re.split(r"\n(?=\b(?:" + "|".join(experience_keywords) + r")\b)", text, flags=re.IGNORECASE)

        for section in sections:
            if any(keyword in section.lower() for keyword in experience_keywords):
                # Extract job title, company, duration
                lines = [line.strip() for line in section.split("\n") if line.strip()]

                for i, line in enumerate(lines):
                    if i > 0:  # Skip the section header
                        # Try to extract company and role
                        company_pattern = r"(at|@|from)?\s*([A-Za-z\s&.,\-]+?)(?:\s*(?:as|role|position))"
                        company_match = re.search(company_pattern, line, re.IGNORECASE)

                        year_pattern = r"(\d{4})\s*[-–]\s*(\d{4}|Present|Current|Ongoing)"
                        year_match = re.search(year_pattern, line)

                        experience.append({
                            "company": company_match.group(2).strip() if company_match else "Not specified",
                            "role": "Not specified",
                            "duration": year_match.group(0) if year_match else "Not specified",
                        })

        return experience if experience else [{"company": "Not specified", "role": "Not specified", "duration": "Not specified"}]

    @staticmethod
    def parse_resume(file_path: str, file_type: str) -> Dict[str, Any]:
        """Parse resume and extract all information."""
        try:
            # Extract text from file
            text = ResumeParser.extract_text(file_path, file_type)

            # Extract individual components
            parsed_data = {
                "name": ResumeParser.extract_name(text),
                "email": ResumeParser.extract_email(text),
                "phone": ResumeParser.extract_phone(text),
                "linkedin": ResumeParser.extract_linkedin(text),
                "github": ResumeParser.extract_github(text),
                "portfolio": ResumeParser.extract_portfolio(text),
                "skills": ResumeParser.extract_skills(text),
                "education": ResumeParser.extract_education(text),
                "experience": ResumeParser.extract_experience(text),
                "projects": [],  # Can be extracted from experience/projects section
                "certifications": [],  # Can be extracted from certifications section
                "achievements": [],  # Can be extracted from achievements section
            }

            return parsed_data
        except Exception as e:
            raise Exception(f"Error parsing resume: {str(e)}")
