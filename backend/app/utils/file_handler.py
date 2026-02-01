"""
File Handler Utility
Handles file upload, validation, and storage
"""

import os
import tempfile
import shutil
from typing import Optional, List
from fastapi import UploadFile
import logging
from datetime import datetime
import uuid

logger = logging.getLogger(__name__)

class FileHandler:
    def __init__(self):
        self.upload_dir = "uploads"
        self.max_file_size = 10 * 1024 * 1024  # 10MB
        self.allowed_extensions = {
            '.pdf', '.doc', '.docx', '.txt', 
            '.jpg', '.jpeg', '.png', '.webp'
        }
        self.allowed_mime_types = {
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain',
            'image/jpeg',
            'image/png',
            'image/webp'
        }
        
        # Create upload directory if it doesn't exist
        os.makedirs(self.upload_dir, exist_ok=True)
    
    def validate_file(self, file: UploadFile) -> bool:
        """
        Validate uploaded file
        """
        try:
            # Check file size
            if hasattr(file, 'size') and file.size > self.max_file_size:
                logger.warning(f"File too large: {file.size} bytes")
                return False
            
            # Check file extension
            if file.filename:
                file_ext = os.path.splitext(file.filename)[1].lower()
                if file_ext not in self.allowed_extensions:
                    logger.warning(f"Invalid file extension: {file_ext}")
                    return False
            
            # Check MIME type
            if file.content_type and file.content_type not in self.allowed_mime_types:
                logger.warning(f"Invalid MIME type: {file.content_type}")
                return False
            
            return True
            
        except Exception as e:
            logger.error(f"Error validating file: {str(e)}")
            return False
    
    async def save_upload(self, file: UploadFile) -> str:
        """
        Save uploaded file to disk and return file path
        """
        try:
            # Generate unique filename
            file_ext = os.path.splitext(file.filename)[1].lower() if file.filename else '.tmp'
            unique_filename = f"{uuid.uuid4()}{file_ext}"
            file_path = os.path.join(self.upload_dir, unique_filename)
            
            # Save file
            with open(file_path, "wb") as buffer:
                content = await file.read()
                buffer.write(content)
            
            logger.info(f"File saved: {file_path}")
            return file_path
            
        except Exception as e:
            logger.error(f"Error saving file: {str(e)}")
            raise
    
    def cleanup_file(self, file_path: str) -> bool:
        """
        Clean up temporary file
        """
        try:
            if os.path.exists(file_path):
                os.remove(file_path)
                logger.info(f"File cleaned up: {file_path}")
                return True
            return False
            
        except Exception as e:
            logger.error(f"Error cleaning up file: {str(e)}")
            return False
    
    def get_file_info(self, file_path: str) -> Optional[dict]:
        """
        Get file information
        """
        try:
            if not os.path.exists(file_path):
                return None
            
            stat = os.stat(file_path)
            return {
                'size': stat.st_size,
                'created': datetime.fromtimestamp(stat.st_ctime),
                'modified': datetime.fromtimestamp(stat.st_mtime),
                'extension': os.path.splitext(file_path)[1].lower()
            }
            
        except Exception as e:
            logger.error(f"Error getting file info: {str(e)}")
            return None
    
    def cleanup_old_files(self, max_age_hours: int = 24) -> int:
        """
        Clean up old uploaded files
        """
        try:
            cleaned_count = 0
            current_time = datetime.now()
            
            for filename in os.listdir(self.upload_dir):
                file_path = os.path.join(self.upload_dir, filename)
                
                if os.path.isfile(file_path):
                    file_time = datetime.fromtimestamp(os.path.getctime(file_path))
                    age_hours = (current_time - file_time).total_seconds() / 3600
                    
                    if age_hours > max_age_hours:
                        os.remove(file_path)
                        cleaned_count += 1
                        logger.info(f"Cleaned up old file: {file_path}")
            
            return cleaned_count
            
        except Exception as e:
            logger.error(f"Error cleaning up old files: {str(e)}")
            return 0