from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# Document Schemas
class DocumentBase(BaseModel):
    title: str
    description: Optional[str] = None


class DocumentCreate(DocumentBase):
    pass


class DocumentResponse(DocumentBase):
    id: str
    file_path: str
    file_size: int
    chunk_count: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# Q&A Schemas
class QuestionRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)
    document_ids: Optional[List[str]] = None  # Filter by specific documents
    top_k: int = Field(5, ge=1, le=20)


class SourceReference(BaseModel):
    document_id: str
    document_title: str
    chunk_index: int
    text: str
    relevance_score: float


class AnswerResponse(BaseModel):
    question: str
    answer: str
    sources: List[SourceReference]
    model: str
    processing_time_ms: float


class HealthResponse(BaseModel):
    status: str
    timestamp: datetime
    version: str
