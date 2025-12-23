# Lecture Notes Q&A System (RAG)

A modern Retrieval-Augmented Generation (RAG) system for querying university lecture notes and course materials using natural language.

## Overview

This project allows users to:
- Upload PDF lecture slides and notes
- Ask questions in natural language
- Receive answers sourced exclusively from uploaded materials
- Get contextual references to specific lecture sections

## Tech Stack

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **LLM Integration**: LangChain
- **AI Models**: OpenAI / Google Gemini API
- **Vector Store**: ChromaDB (persistent, scalable)
- **PDF Processing**: PyPDF2, pdfplumber
- **Embeddings**: OpenAI embeddings or SentenceTransformers
- **Database**: SQLite (development), PostgreSQL (production)

### Frontend
- **Framework**: Next.js 14+ (React)
- **Styling**: Tailwind CSS
- **State Management**: React Query / Zustand
- **Language**: TypeScript
- **HTTP Client**: Axios

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Testing**: pytest (backend), Jest (frontend)
- **CI/CD**: GitHub Actions ready

## Project Structure

```
lecture-note-qa/
├── backend/              # FastAPI application
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py      # FastAPI app entry point
│   │   ├── config.py    # Configuration and settings
│   │   ├── models.py    # SQLAlchemy models
│   │   ├── schemas.py   # Pydantic schemas
│   │   ├── api/         # API routes
│   │   ├── services/    # Business logic
│   │   ├── db/          # Database utilities
│   │   └── utils/       # Helper functions
│   ├── tests/           # Unit and integration tests
│   ├── requirements.txt  # Python dependencies
│   ├── .env.example     # Environment variables template
│   └── Makefile         # Development commands
├── frontend/            # Next.js application
│   ├── src/
│   │   ├── app/         # App directory (Next.js 13+)
│   │   ├── components/  # Reusable React components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and helpers
│   │   ├── types/       # TypeScript types
│   │   └── styles/      # Global styles
│   ├── public/          # Static assets
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── .env.example
├── docker-compose.yml   # Local development setup
├── README.md            # This file
└── .gitignore
```

## Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- Docker & Docker Compose (optional)
- API keys: OpenAI or Google Gemini

### Backend Setup

```bash
# Create virtual environment
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your API keys and settings

# Run development server
make dev
# Or: uvicorn app.main:app --reload
```

### Frontend Setup

```bash
# Install dependencies
cd frontend
npm install

# Configure environment
cp .env.example .env.local

# Run development server
npm run dev
# Visit http://localhost:3000
```

### Using Docker Compose

```bash
docker-compose up -d
# Backend: http://localhost:8000
# Frontend: http://localhost:3000
# API docs: http://localhost:8000/docs
```

## API Endpoints

### Document Management
- `POST /api/documents/upload` - Upload PDF files
- `GET /api/documents` - List uploaded documents
- `DELETE /api/documents/{document_id}` - Delete a document
- `GET /api/documents/{document_id}` - Get document metadata

### Question Answering
- `POST /api/qa/ask` - Submit a question and get answer with sources
- `GET /api/qa/history` - Get query history

### Health & Info
- `GET /api/health` - Health check
- `GET /api/docs` - Interactive API documentation (Swagger)

## Development

### Backend Commands

```bash
cd backend
make dev          # Run development server
make test         # Run tests
make lint         # Run linting
make format       # Format code
make clean        # Clean cache/build files
```

### Frontend Commands

```bash
cd frontend
npm run dev       # Development server
npm run build     # Production build
npm run lint      # Run linting
npm run type-check # TypeScript checking
npm test          # Run tests
```

## Configuration

### Environment Variables

**Backend (.env)**
```
OPENAI_API_KEY=your_api_key_here
GEMINI_API_KEY=your_api_key_here
DATABASE_URL=sqlite:///./lecture_qa.db
CHROMA_DB_PATH=./chroma_data
DEBUG=False
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=Lecture Q&A
```

## Testing

```bash
# Backend tests
cd backend
pytest tests/

# Frontend tests
cd frontend
npm test
```

## Performance Considerations

1. **Vector Embeddings**: Pre-computed for faster queries
2. **Caching**: Query results cached with Redis (optional)
3. **PDF Processing**: Async task queue for large documents
4. **Pagination**: Large result sets paginated
5. **Index Optimization**: FAISS/Chroma indices optimized for search speed

## Security

- Input validation on all endpoints
- CORS properly configured
- API authentication (JWT tokens) ready
- Rate limiting on Q&A endpoints
- No sensitive data in logs
- Environment variables for secrets

## Deployment

Ready for deployment to:
- AWS (EC2, ECS, Lambda)
- Google Cloud Run
- Azure Container Instances
- Heroku
- DigitalOcean

See `deployment/` directory for cloud-specific configurations.

## Contributing

1. Create a feature branch
2. Follow code style guidelines
3. Write tests for new features
4. Submit pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open a GitHub issue.
