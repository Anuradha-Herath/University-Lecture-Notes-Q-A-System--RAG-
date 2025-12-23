from pydantic_settings import BaseSettings
from typing import List
import os
from functools import lru_cache


class Settings(BaseSettings):
    # Application
    APP_NAME: str = "Lecture Notes Q&A"
    DEBUG: bool = False
    ENVIRONMENT: str = "development"
    
    # API Keys
    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = "gpt-3.5-turbo"
    GEMINI_API_KEY: str = ""
    
    # Database
    DATABASE_URL: str = "sqlite:///./lecture_qa.db"
    
    # Vector Store
    CHROMA_DB_PATH: str = "./chroma_data"
    VECTOR_SEARCH_TOP_K: int = 5
    
    # Security
    SECRET_KEY: str = "change-me-in-production"
    ALGORITHM: str = "HS256"
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:8000"]
    
    # File Upload
    MAX_UPLOAD_SIZE_MB: int = 50
    ALLOWED_EXTENSIONS: List[str] = ["pdf", "txt", "docx"]
    UPLOAD_DIR: str = "uploads"
    
    # Embeddings
    EMBEDDINGS_MODEL: str = "OpenAI"  # Options: OpenAI, SentenceTransformers
    SENTENCE_TRANSFORMERS_MODEL: str = "all-MiniLM-L6-v2"
    
    # Chunking
    CHUNK_SIZE: int = 1000
    CHUNK_OVERLAP: int = 200
    
    # Logging
    LOG_LEVEL: str = "INFO"
    
    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

# Create upload directory if it doesn't exist
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
