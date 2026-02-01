"""
Recommendation Engine Service
Uses ML and semantic similarity to match students with relevant internships
"""

import numpy as np
import pandas as pd
from typing import List, Dict, Any, Optional
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer
import logging
import json
from datetime import datetime, timedelta

logger = logging.getLogger(__name__)

class RecommendationEngine:
    def __init__(self):
        # Load sentence transformer for semantic similarity
        try:
            self.sentence_model = SentenceTransformer('all-MiniLM-L6-v2')
        except Exception as e:
            logger.warning(f"Could not load sentence transformer: {e}")
            self.sentence_model = None
        
        # Initialize TF-IDF vectorizer
        self.tfidf_vectorizer = TfidfVectorizer(
            max_features=1000,
            stop_words='english',
            ngram_range=(1, 2)
        )
        
        # Mock internship dataset (in production, this would come from database)
        self.internships_data = self._load_mock_internships()
    
    async def load_internships(self) -> List[Dict[str, Any]]:
        """
        Load internship data from database or dataset
        """
        try:
            # In production, this would query the database
            return self.internships_data
        except Exception as e:
            logger.error(f"Error loading internships: {str(e)}")
            return []
    
    async def generate_recommendations(
        self, 
        student_profile: Dict[str, Any], 
        internships: List[Dict[str, Any]], 
        filters: Optional[Dict[str, Any]] = None
    ) -> List[Dict[str, Any]]:
        """
        Generate personalized internship recommendations using ML
        """
        try:
            if not internships:
                internships = await self.load_internships()
            
            # Apply filters if provided
            if filters:
                internships = self._apply_filters(internships, filters)
            
            # Calculate similarity scores
            recommendations = []
            
            for internship in internships:
                # Calculate match score
                match_data = await self._calculate_match_score(student_profile, internship)
                
                if match_data['match_percentage'] > 30:  # Minimum threshold
                    recommendation = {
                        **internship,
                        'match_percentage': match_data['match_percentage'],
                        'matched_skills': match_data['matched_skills'],
                        'missing_skills': match_data['missing_skills'],
                        'skill_match_score': match_data['skill_match_score'],
                        'semantic_similarity': match_data['semantic_similarity']
                    }
                    recommendations.append(recommendation)
            
            # Sort by match percentage
            recommendations.sort(key=lambda x: x['match_percentage'], reverse=True)
            
            # Return top recommendations
            return recommendations[:20]
            
        except Exception as e:
            logger.error(f"Error generating recommendations: {str(e)}")
            return []
    
    async def get_filtered_internships(
        self,
        skip: int = 0,
        limit: int = 50,
        location: Optional[str] = None,
        skills: Optional[List[str]] = None,
        job_type: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """
        Get filtered list of internships for browsing
        """
        try:
            internships = await self.load_internships()
            
            # Apply filters
            filtered = internships
            
            if location:
                filtered = [i for i in filtered if location.lower() in i['location'].lower()]
            
            if job_type:
                filtered = [i for i in filtered if i['job_type'].lower() == job_type.lower()]
            
            if skills:
                filtered = [
                    i for i in filtered 
                    if any(skill.lower() in [s.lower() for s in i['required_skills']] for skill in skills)
                ]
            
            # Apply pagination
            return filtered[skip:skip + limit]
            
        except Exception as e:
            logger.error(f"Error filtering internships: {str(e)}")
            return []
    
    async def _calculate_match_score(
        self, 
        student_profile: Dict[str, Any], 
        internship: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Calculate comprehensive match score between student and internship
        """
        try:
            student_skills = [skill.lower() for skill in student_profile.get('extracted_skills', [])]
            required_skills = [skill.lower() for skill in internship.get('required_skills', [])]
            
            # 1. Skill-based matching
            matched_skills = list(set(student_skills) & set(required_skills))
            missing_skills = list(set(required_skills) - set(student_skills))
            
            skill_match_score = len(matched_skills) / len(required_skills) if required_skills else 0
            
            # 2. Semantic similarity using sentence transformers
            semantic_similarity = 0.0
            if self.sentence_model:
                try:
                    # Create text representations
                    student_text = self._create_student_text(student_profile)
                    internship_text = self._create_internship_text(internship)
                    
                    # Calculate embeddings
                    student_embedding = self.sentence_model.encode([student_text])
                    internship_embedding = self.sentence_model.encode([internship_text])
                    
                    # Calculate cosine similarity
                    similarity_matrix = cosine_similarity(student_embedding, internship_embedding)
                    semantic_similarity = similarity_matrix[0][0]
                    
                except Exception as e:
                    logger.warning(f"Error calculating semantic similarity: {e}")
            
            # 3. Experience level matching
            experience_match = self._calculate_experience_match(
                student_profile.get('experience_level', 'Entry'),
                internship.get('experience_required', 'Entry')
            )
            
            # 4. Interest alignment
            interest_match = self._calculate_interest_match(
                student_profile.get('interests', []),
                internship.get('title', '') + ' ' + internship.get('description', '')
            )
            
            # 5. Location preference (if applicable)
            location_match = self._calculate_location_match(
                student_profile.get('location', ''),
                internship.get('location', ''),
                internship.get('job_type', '')
            )
            
            # Weighted final score
            weights = {
                'skill_match': 0.4,
                'semantic_similarity': 0.25,
                'experience_match': 0.15,
                'interest_match': 0.15,
                'location_match': 0.05
            }
            
            final_score = (
                weights['skill_match'] * skill_match_score +
                weights['semantic_similarity'] * semantic_similarity +
                weights['experience_match'] * experience_match +
                weights['interest_match'] * interest_match +
                weights['location_match'] * location_match
            )
            
            # Convert to percentage
            match_percentage = min(100, max(0, final_score * 100))
            
            return {
                'match_percentage': round(match_percentage, 1),
                'matched_skills': [skill.title() for skill in matched_skills],
                'missing_skills': [skill.title() for skill in missing_skills],
                'skill_match_score': skill_match_score,
                'semantic_similarity': semantic_similarity,
                'experience_match': experience_match,
                'interest_match': interest_match,
                'location_match': location_match
            }
            
        except Exception as e:
            logger.error(f"Error calculating match score: {str(e)}")
            return {
                'match_percentage': 0,
                'matched_skills': [],
                'missing_skills': [],
                'skill_match_score': 0,
                'semantic_similarity': 0,
                'experience_match': 0,
                'interest_match': 0,
                'location_match': 0
            }
    
    def _create_student_text(self, student_profile: Dict[str, Any]) -> str:
        """Create text representation of student profile"""
        parts = []
        
        if student_profile.get('extracted_skills'):
            parts.append(f"Skills: {', '.join(student_profile['extracted_skills'])}")
        
        if student_profile.get('interests'):
            parts.append(f"Interests: {', '.join(student_profile['interests'])}")
        
        if student_profile.get('education'):
            parts.append(f"Education: {student_profile['education']}")
        
        if student_profile.get('experience_level'):
            parts.append(f"Experience: {student_profile['experience_level']}")
        
        return '. '.join(parts)
    
    def _create_internship_text(self, internship: Dict[str, Any]) -> str:
        """Create text representation of internship"""
        parts = []
        
        if internship.get('title'):
            parts.append(f"Title: {internship['title']}")
        
        if internship.get('required_skills'):
            parts.append(f"Required Skills: {', '.join(internship['required_skills'])}")
        
        if internship.get('description'):
            parts.append(f"Description: {internship['description'][:200]}")
        
        return '. '.join(parts)
    
    def _calculate_experience_match(self, student_level: str, required_level: str) -> float:
        """Calculate experience level compatibility"""
        level_hierarchy = {'Entry': 1, 'Intermediate': 2, 'Experienced': 3}
        
        student_score = level_hierarchy.get(student_level, 1)
        required_score = level_hierarchy.get(required_level, 1)
        
        # Perfect match
        if student_score == required_score:
            return 1.0
        
        # Student overqualified (still good match)
        if student_score > required_score:
            return 0.8
        
        # Student underqualified
        if student_score < required_score:
            gap = required_score - student_score
            return max(0.3, 1.0 - (gap * 0.3))
        
        return 0.5
    
    def _calculate_interest_match(self, student_interests: List[str], internship_text: str) -> float:
        """Calculate interest alignment score"""
        if not student_interests:
            return 0.5
        
        internship_lower = internship_text.lower()
        matches = 0
        
        for interest in student_interests:
            interest_keywords = interest.lower().split()
            for keyword in interest_keywords:
                if keyword in internship_lower:
                    matches += 1
                    break
        
        return matches / len(student_interests) if student_interests else 0.5
    
    def _calculate_location_match(self, student_location: str, internship_location: str, job_type: str) -> float:
        """Calculate location compatibility"""
        # Remote jobs always match
        if job_type.lower() == 'remote':
            return 1.0
        
        if not student_location or not internship_location:
            return 0.5
        
        student_city = student_location.split(',')[0].strip().lower()
        internship_city = internship_location.split(',')[0].strip().lower()
        
        # Same city
        if student_city == internship_city:
            return 1.0
        
        # Same state/region (basic check)
        if len(student_location.split(',')) > 1 and len(internship_location.split(',')) > 1:
            student_region = student_location.split(',')[1].strip().lower()
            internship_region = internship_location.split(',')[1].strip().lower()
            if student_region == internship_region:
                return 0.7
        
        # Different locations
        return 0.3 if job_type.lower() == 'hybrid' else 0.1
    
    def _apply_filters(self, internships: List[Dict[str, Any]], filters: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Apply filtering criteria to internships list"""
        filtered = internships
        
        if filters.get('location'):
            location = filters['location'].lower()
            filtered = [i for i in filtered if location in i['location'].lower()]
        
        if filters.get('job_type'):
            job_type = filters['job_type'].lower()
            filtered = [i for i in filtered if i['job_type'].lower() == job_type]
        
        if filters.get('skills'):
            required_skills = [skill.lower() for skill in filters['skills']]
            filtered = [
                i for i in filtered 
                if any(skill in [s.lower() for s in i['required_skills']] for skill in required_skills)
            ]
        
        if filters.get('max_results'):
            filtered = filtered[:filters['max_results']]
        
        return filtered
    
    def _load_mock_internships(self) -> List[Dict[str, Any]]:
        """Load mock internship data for demo purposes"""
        return [
            {
                "internship_id": "INT001",
                "title": "Frontend Developer Intern",
                "company": "TechCorp Solutions",
                "company_logo": "https://via.placeholder.com/100x100/007AFF/white?text=TC",
                "location": "Bangalore, India",
                "job_type": "Remote",
                "duration": "3 months",
                "stipend": "₹25,000/month",
                "required_skills": ["React", "JavaScript", "CSS", "HTML", "Git", "TypeScript"],
                "description": "Join our dynamic frontend team to build next-generation web applications using React and modern JavaScript frameworks.",
                "requirements": ["Strong knowledge of React and JavaScript", "Experience with responsive design", "Understanding of version control (Git)", "Problem-solving mindset"],
                "benefits": ["Mentorship program", "Flexible working hours", "Learning stipend", "Certificate of completion"],
                "apply_link": "https://techcorp.com/careers/frontend-intern",
                "posted_date": "2025-01-15",
                "application_deadline": "2025-02-15",
                "experience_required": "Entry"
            },
            {
                "internship_id": "INT002",
                "title": "Full Stack Development Intern",
                "company": "StartupXYZ",
                "company_logo": "https://via.placeholder.com/100x100/5856D6/white?text=SXY",
                "location": "Remote",
                "job_type": "Hybrid",
                "duration": "6 months",
                "stipend": "₹30,000/month",
                "required_skills": ["React", "Node.js", "MongoDB", "Express", "JavaScript", "Python"],
                "description": "Work on cutting-edge projects spanning frontend and backend development in a fast-paced startup environment.",
                "requirements": ["Knowledge of React or similar frontend framework", "Basic understanding of backend concepts", "Eagerness to learn new technologies", "Strong communication skills"],
                "benefits": ["Stock options", "Mentorship from senior developers", "Flexible schedule", "Modern tech stack exposure"],
                "apply_link": "https://startupxyz.com/internships",
                "posted_date": "2025-01-10",
                "application_deadline": "2025-02-10",
                "experience_required": "Intermediate"
            },
            {
                "internship_id": "INT003",
                "title": "AI/ML Research Intern",
                "company": "DataScience Labs",
                "company_logo": "https://via.placeholder.com/100x100/AF52DE/white?text=DSL",
                "location": "Hyderabad, India",
                "job_type": "On-site",
                "duration": "4 months",
                "stipend": "₹35,000/month",
                "required_skills": ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy", "Scikit-learn"],
                "description": "Contribute to cutting-edge AI research projects and develop machine learning models for real-world applications.",
                "requirements": ["Strong Python programming skills", "Understanding of ML concepts", "Mathematical background", "Research mindset"],
                "benefits": ["Research publication opportunities", "Conference attendance", "Industry mentorship", "High-end GPU access"],
                "apply_link": "https://datascienceLabs.com/careers",
                "posted_date": "2025-01-12",
                "application_deadline": "2025-02-20",
                "experience_required": "Intermediate"
            }
        ]