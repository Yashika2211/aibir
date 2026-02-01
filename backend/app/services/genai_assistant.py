"""
GenAI Assistant Service
Provides AI-powered career advice, explanations, and insights
"""

import openai
from typing import Dict, Any, List, Optional
import logging
import json
from datetime import datetime

logger = logging.getLogger(__name__)

class GenAIAssistant:
    def __init__(self):
        # Initialize OpenAI client (you'll need to set OPENAI_API_KEY environment variable)
        self.client = None
        try:
            import os
            api_key = os.getenv("OPENAI_API_KEY")
            if api_key:
                openai.api_key = api_key
                self.client = openai
        except Exception as e:
            logger.warning(f"OpenAI not configured: {e}")
    
    async def generate_career_insights(
        self, 
        student_profile: Dict[str, Any], 
        recommendations: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Generate comprehensive career insights using AI
        """
        try:
            # Mock insights for demo (replace with actual AI generation)
            skills = student_profile.get('extracted_skills', [])
            interests = student_profile.get('interests', [])
            
            # Analyze skill gaps from recommendations
            all_required_skills = set()
            for rec in recommendations[:5]:  # Top 5 recommendations
                all_required_skills.update(rec.get('required_skills', []))
            
            current_skills_lower = [skill.lower() for skill in skills]
            skill_gaps = [
                skill for skill in all_required_skills 
                if skill.lower() not in current_skills_lower
            ]
            
            # Generate career suggestions
            career_suggestions = self._generate_career_suggestions(skills, interests, skill_gaps)
            
            # Market trends analysis
            market_trends = self._analyze_market_trends(skills)
            
            return {
                "total_matches_found": len(recommendations),
                "top_skills_in_demand": self._get_trending_skills(),
                "skill_gaps": skill_gaps[:10],  # Top 10 gaps
                "career_suggestions": career_suggestions,
                "market_trends": market_trends,
                "salary_insights": self._get_salary_insights(skills, interests)
            }
            
        except Exception as e:
            logger.error(f"Error generating career insights: {str(e)}")
            return self._get_fallback_insights()
    
    async def explain_recommendation(
        self, 
        student_profile: Dict[str, Any], 
        recommendation: Dict[str, Any]
    ) -> str:
        """
        Generate AI explanation for why an internship was recommended
        """
        try:
            if self.client:
                return await self._generate_ai_explanation(student_profile, recommendation)
            else:
                return self._generate_template_explanation(student_profile, recommendation)
                
        except Exception as e:
            logger.error(f"Error explaining recommendation: {str(e)}")
            return self._generate_template_explanation(student_profile, recommendation)
    
    async def get_career_advice(
        self, 
        student_profile: Dict[str, Any], 
        question: str
    ) -> str:
        """
        Provide personalized career advice using AI
        """
        try:
            if self.client:
                return await self._generate_ai_advice(student_profile, question)
            else:
                return self._generate_template_advice(student_profile, question)
                
        except Exception as e:
            logger.error(f"Error generating career advice: {str(e)}")
            return "I'm sorry, I'm having trouble generating advice right now. Please try again later."
    
    async def get_market_trends(self) -> Dict[str, Any]:
        """
        Get current job market trends and insights
        """
        try:
            return {
                "trending_skills": [
                    {"skill": "TypeScript", "growth": 45, "demand": "High"},
                    {"skill": "React", "growth": 38, "demand": "Very High"},
                    {"skill": "Python", "growth": 42, "demand": "Very High"},
                    {"skill": "Docker", "growth": 55, "demand": "High"},
                    {"skill": "Kubernetes", "growth": 62, "demand": "High"},
                    {"skill": "AWS", "growth": 48, "demand": "Very High"},
                    {"skill": "Machine Learning", "growth": 67, "demand": "Very High"},
                    {"skill": "Node.js", "growth": 35, "demand": "High"}
                ],
                "industry_growth": {
                    "AI/ML": 78,
                    "Cloud Computing": 65,
                    "Frontend Development": 42,
                    "Backend Development": 38,
                    "DevOps": 58,
                    "Data Science": 72,
                    "Cybersecurity": 55,
                    "Mobile Development": 32
                },
                "salary_trends": {
                    "entry_level": {"min": 300000, "max": 800000, "currency": "INR"},
                    "mid_level": {"min": 800000, "max": 1500000, "currency": "INR"},
                    "senior_level": {"min": 1500000, "max": 3000000, "currency": "INR"}
                },
                "job_market_outlook": "The tech job market in India continues to show strong growth, with AI/ML and cloud technologies leading demand. Entry-level positions are abundant, especially for candidates with modern tech stacks.",
                "generated_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error getting market trends: {str(e)}")
            return {"error": "Unable to fetch market trends"}
    
    async def analyze_career_path(self, resume_text: str) -> Dict[str, Any]:
        """
        Analyze potential career paths based on resume
        """
        try:
            # Mock career path analysis
            return {
                "primary_path": "Full Stack Development",
                "alternative_paths": ["Frontend Specialist", "Backend Developer", "DevOps Engineer"],
                "growth_potential": "High",
                "recommended_next_steps": [
                    "Learn TypeScript for better React development",
                    "Gain experience with cloud platforms (AWS/Azure)",
                    "Build full-stack projects for portfolio",
                    "Contribute to open-source projects"
                ],
                "timeline": "6-12 months to reach intermediate level"
            }
            
        except Exception as e:
            logger.error(f"Error analyzing career path: {str(e)}")
            return {}
    
    async def _generate_ai_explanation(
        self, 
        student_profile: Dict[str, Any], 
        recommendation: Dict[str, Any]
    ) -> str:
        """
        Generate AI-powered explanation using OpenAI
        """
        try:
            prompt = f"""
            As a career counselor, explain why this internship is a good match for the student.
            
            Student Profile:
            - Skills: {', '.join(student_profile.get('extracted_skills', []))}
            - Experience Level: {student_profile.get('experience_level', 'Entry')}
            - Interests: {', '.join(student_profile.get('interests', []))}
            - Education: {student_profile.get('education', 'Computer Science')}
            
            Internship:
            - Title: {recommendation.get('title', '')}
            - Company: {recommendation.get('company', '')}
            - Required Skills: {', '.join(recommendation.get('required_skills', []))}
            - Match Percentage: {recommendation.get('match_percentage', 0)}%
            
            Provide a personalized, encouraging explanation in 2-3 sentences focusing on:
            1. Why this is a good match
            2. What the student brings to the role
            3. Growth opportunities
            """
            
            response = await self.client.ChatCompletion.acreate(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=150,
                temperature=0.7
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            logger.error(f"Error generating AI explanation: {str(e)}")
            return self._generate_template_explanation(student_profile, recommendation)
    
    def _generate_template_explanation(
        self, 
        student_profile: Dict[str, Any], 
        recommendation: Dict[str, Any]
    ) -> str:
        """
        Generate template-based explanation
        """
        skills = student_profile.get('extracted_skills', [])
        matched_skills = recommendation.get('matched_skills', [])
        missing_skills = recommendation.get('missing_skills', [])
        match_percentage = recommendation.get('match_percentage', 0)
        
        if match_percentage >= 90:
            strength = "Excellent"
        elif match_percentage >= 75:
            strength = "Strong"
        elif match_percentage >= 60:
            strength = "Good"
        else:
            strength = "Potential"
        
        explanation = f"{strength} match! "
        
        if matched_skills:
            explanation += f"Your expertise in {', '.join(matched_skills[:3])} aligns perfectly with this role. "
        
        if missing_skills:
            if len(missing_skills) <= 2:
                explanation += f"Consider learning {', '.join(missing_skills)} to become an even stronger candidate. "
            else:
                explanation += f"This role offers great learning opportunities in {', '.join(missing_skills[:2])} and other technologies. "
        
        explanation += "This internship provides excellent growth potential and industry exposure."
        
        return explanation
    
    def _generate_career_suggestions(
        self, 
        skills: List[str], 
        interests: List[str], 
        skill_gaps: List[str]
    ) -> List[str]:
        """
        Generate personalized career suggestions
        """
        suggestions = []
        
        # Skill-based suggestions
        if any(skill.lower() in ['react', 'javascript', 'html', 'css'] for skill in skills):
            if 'typescript' in [gap.lower() for gap in skill_gaps]:
                suggestions.append("Learn TypeScript to enhance your React development skills")
        
        if 'python' in [skill.lower() for skill in skills]:
            if any(gap.lower() in ['django', 'flask'] for gap in skill_gaps):
                suggestions.append("Explore backend frameworks like Django or Flask")
        
        # Interest-based suggestions
        if any('ai' in interest.lower() or 'ml' in interest.lower() for interest in interests):
            suggestions.append("Build machine learning projects to showcase your AI/ML interests")
        
        # General suggestions
        suggestions.extend([
            "Contribute to open-source projects to gain real-world experience",
            "Build a portfolio showcasing your best projects",
            "Network with professionals in your field of interest",
            "Consider obtaining relevant certifications for your target roles"
        ])
        
        return suggestions[:8]  # Limit to 8 suggestions
    
    def _analyze_market_trends(self, skills: List[str]) -> Dict[str, Any]:
        """
        Analyze market trends based on student skills
        """
        return {
            "skill_demand": "High demand for your skill set in the current market",
            "growth_sectors": ["AI/ML", "Cloud Computing", "Web Development"],
            "emerging_technologies": ["TypeScript", "Docker", "Kubernetes", "GraphQL"],
            "market_outlook": "Positive growth expected in tech sector"
        }
    
    def _get_trending_skills(self) -> List[str]:
        """
        Get list of currently trending skills
        """
        return [
            "React", "Python", "JavaScript", "TypeScript", "Node.js", 
            "AWS", "Docker", "Kubernetes", "Machine Learning", "MongoDB"
        ]
    
    def _get_salary_insights(self, skills: List[str], interests: List[str]) -> Dict[str, Any]:
        """
        Get salary insights based on skills and interests
        """
        return {
            "entry_level_range": "₹3-8 LPA",
            "mid_level_range": "₹8-15 LPA",
            "senior_level_range": "₹15-30 LPA",
            "high_paying_skills": ["Machine Learning", "AWS", "React", "Python"],
            "growth_potential": "High"
        }
    
    def _get_fallback_insights(self) -> Dict[str, Any]:
        """
        Fallback insights when AI generation fails
        """
        return {
            "total_matches_found": 0,
            "top_skills_in_demand": ["React", "Python", "JavaScript", "AWS", "Docker"],
            "skill_gaps": ["TypeScript", "Kubernetes", "MongoDB"],
            "career_suggestions": [
                "Build more projects to showcase your skills",
                "Learn trending technologies in your field",
                "Network with industry professionals",
                "Consider relevant certifications"
            ],
            "market_trends": {
                "outlook": "Positive growth in tech sector"
            },
            "salary_insights": {
                "entry_level_range": "₹3-8 LPA"
            }
        }
    
    async def _generate_ai_advice(
        self, 
        student_profile: Dict[str, Any], 
        question: str
    ) -> str:
        """
        Generate AI-powered career advice
        """
        # Mock AI advice generation
        return f"Based on your profile and question about '{question}', I recommend focusing on building practical projects that showcase your skills. Consider contributing to open-source projects and networking with professionals in your field."
    
    def _generate_template_advice(
        self, 
        student_profile: Dict[str, Any], 
        question: str
    ) -> str:
        """
        Generate template-based career advice
        """
        return "Focus on building a strong portfolio, learning in-demand skills, and gaining practical experience through internships and projects. Network with industry professionals and stay updated with the latest technology trends."