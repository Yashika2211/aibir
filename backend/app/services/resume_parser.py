"""
Resume Parser Service
Handles extraction of text from various file formats (PDF, DOC, DOCX, images)
"""

import fitz  # PyMuPDF
import docx
from PIL import Image
import pytesseract
import os
import logging
from typing import Optional, Dict, Any
import aiofiles
import tempfile

logger = logging.getLogger(__name__)

class ResumeParser:
    def __init__(self):
        self.supported_formats = {
            'application/pdf': self._parse_pdf,
            'application/msword': self._parse_doc,
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': self._parse_docx,
            'text/plain': self._parse_txt,
            'image/jpeg': self._parse_image,
            'image/png': self._parse_image,
            'image/webp': self._parse_image
        }
    
    async def extract_text(self, file_path: str) -> str:
        """
        Extract text from uploaded resume file
        """
        try:
            # Determine file type
            file_extension = os.path.splitext(file_path)[1].lower()
            
            if file_extension == '.pdf':
                return await self._parse_pdf(file_path)
            elif file_extension in ['.doc', '.docx']:
                return await self._parse_docx(file_path)
            elif file_extension == '.txt':
                return await self._parse_txt(file_path)
            elif file_extension in ['.jpg', '.jpeg', '.png', '.webp']:
                return await self._parse_image(file_path)
            else:
                raise ValueError(f"Unsupported file format: {file_extension}")
                
        except Exception as e:
            logger.error(f"Error extracting text from {file_path}: {str(e)}")
            raise
    
    async def _parse_pdf(self, file_path: str) -> str:
        """Extract text from PDF using PyMuPDF"""
        try:
            text = ""
            doc = fitz.open(file_path)
            
            for page_num in range(len(doc)):
                page = doc.load_page(page_num)
                text += page.get_text()
            
            doc.close()
            return self._clean_text(text)
            
        except Exception as e:
            logger.error(f"Error parsing PDF: {str(e)}")
            raise
    
    async def _parse_docx(self, file_path: str) -> str:
        """Extract text from DOCX using python-docx"""
        try:
            doc = docx.Document(file_path)
            text = ""
            
            for paragraph in doc.paragraphs:
                text += paragraph.text + "\n"
            
            # Extract text from tables
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        text += cell.text + " "
                    text += "\n"
            
            return self._clean_text(text)
            
        except Exception as e:
            logger.error(f"Error parsing DOCX: {str(e)}")
            raise
    
    async def _parse_doc(self, file_path: str) -> str:
        """Extract text from DOC (legacy format)"""
        try:
            # For DOC files, we'll use a simple approach
            # In production, you might want to use python-docx2txt or similar
            import subprocess
            
            # Convert DOC to text using antiword (if available)
            try:
                result = subprocess.run(
                    ['antiword', file_path], 
                    capture_output=True, 
                    text=True, 
                    timeout=30
                )
                if result.returncode == 0:
                    return self._clean_text(result.stdout)
            except (subprocess.TimeoutExpired, FileNotFoundError):
                pass
            
            # Fallback: treat as binary and extract what we can
            with open(file_path, 'rb') as file:
                content = file.read()
                # Simple text extraction from binary
                text = content.decode('utf-8', errors='ignore')
                return self._clean_text(text)
                
        except Exception as e:
            logger.error(f"Error parsing DOC: {str(e)}")
            raise
    
    async def _parse_txt(self, file_path: str) -> str:
        """Extract text from TXT file"""
        try:
            async with aiofiles.open(file_path, 'r', encoding='utf-8') as file:
                content = await file.read()
                return self._clean_text(content)
                
        except UnicodeDecodeError:
            # Try different encodings
            for encoding in ['latin-1', 'cp1252', 'iso-8859-1']:
                try:
                    async with aiofiles.open(file_path, 'r', encoding=encoding) as file:
                        content = await file.read()
                        return self._clean_text(content)
                except UnicodeDecodeError:
                    continue
            
            raise ValueError("Unable to decode text file")
            
        except Exception as e:
            logger.error(f"Error parsing TXT: {str(e)}")
            raise
    
    async def _parse_image(self, file_path: str) -> str:
        """Extract text from image using OCR (Tesseract)"""
        try:
            # Open image
            image = Image.open(file_path)
            
            # Perform OCR
            text = pytesseract.image_to_string(image, lang='eng')
            
            return self._clean_text(text)
            
        except Exception as e:
            logger.error(f"Error parsing image with OCR: {str(e)}")
            # Return empty string if OCR fails
            return ""
    
    def _clean_text(self, text: str) -> str:
        """Clean and normalize extracted text"""
        if not text:
            return ""
        
        # Remove extra whitespace
        text = ' '.join(text.split())
        
        # Remove special characters but keep important punctuation
        import re
        text = re.sub(r'[^\w\s\.\,\;\:\-\(\)\@\+\#]', ' ', text)
        
        # Remove multiple spaces
        text = re.sub(r'\s+', ' ', text)
        
        return text.strip()
    
    async def extract_sections(self, text: str) -> Dict[str, str]:
        """
        Extract different sections from resume text
        """
        sections = {
            'contact': '',
            'summary': '',
            'experience': '',
            'education': '',
            'skills': '',
            'projects': '',
            'certifications': ''
        }
        
        try:
            import re
            
            # Define section patterns
            patterns = {
                'contact': r'(email|phone|address|linkedin|github)',
                'summary': r'(summary|objective|profile|about)',
                'experience': r'(experience|work|employment|career)',
                'education': r'(education|academic|degree|university|college)',
                'skills': r'(skills|technical|technologies|programming)',
                'projects': r'(projects|portfolio|work samples)',
                'certifications': r'(certifications|certificates|awards)'
            }
            
            lines = text.split('\n')
            current_section = 'summary'
            
            for line in lines:
                line_lower = line.lower().strip()
                
                # Check if line is a section header
                for section, pattern in patterns.items():
                    if re.search(pattern, line_lower) and len(line.strip()) < 50:
                        current_section = section
                        break
                
                # Add line to current section
                if line.strip():
                    sections[current_section] += line + '\n'
            
            return sections
            
        except Exception as e:
            logger.error(f"Error extracting sections: {str(e)}")
            return sections
    
    async def extract_contact_info(self, text: str) -> Dict[str, Optional[str]]:
        """
        Extract contact information from resume text
        """
        contact_info = {
            'email': None,
            'phone': None,
            'linkedin': None,
            'github': None
        }
        
        try:
            import re
            
            # Email pattern
            email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
            emails = re.findall(email_pattern, text)
            if emails:
                contact_info['email'] = emails[0]
            
            # Phone pattern
            phone_pattern = r'(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}'
            phones = re.findall(phone_pattern, text)
            if phones:
                contact_info['phone'] = ''.join(phones[0]) if isinstance(phones[0], tuple) else phones[0]
            
            # LinkedIn pattern
            linkedin_pattern = r'linkedin\.com/in/[\w-]+'
            linkedin = re.search(linkedin_pattern, text, re.IGNORECASE)
            if linkedin:
                contact_info['linkedin'] = linkedin.group()
            
            # GitHub pattern
            github_pattern = r'github\.com/[\w-]+'
            github = re.search(github_pattern, text, re.IGNORECASE)
            if github:
                contact_info['github'] = github.group()
            
            return contact_info
            
        except Exception as e:
            logger.error(f"Error extracting contact info: {str(e)}")
            return contact_info