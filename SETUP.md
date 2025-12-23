# Development Setup Guide

## Project Initialization Complete ✅

Your Lecture Notes Q&A system is now ready for development!

## Prerequisites

- **Python 3.10+** (for backend)
- **Node.js 18+** (for frontend)
- **Docker & Docker Compose** (optional, for containerized development)

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Create Virtual Environment
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Environment
```bash
cp .env.example .env
# Edit .env with your API keys:
# - OPENAI_API_KEY or GEMINI_API_KEY
# - Other configuration settings
```

### 5. Initialize Database
```bash
make db-init
# Or: python -c "from app.db import init_db; init_db()"
```

### 6. Run Development Server
```bash
make dev
# Or: uvicorn app.main:app --reload

# API will be available at: http://localhost:8000
# Swagger docs: http://localhost:8000/docs
```

### Useful Backend Commands
```bash
make test       # Run unit tests
make lint       # Run code linting
make format     # Format code with Black
make clean      # Clean cache/build files
```

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env.local
# Keep default settings or customize as needed
```

### 4. Run Development Server
```bash
npm run dev

# App will be available at: http://localhost:3000
```

### Useful Frontend Commands
```bash
npm run build       # Production build
npm run lint        # Run linting
npm run type-check  # TypeScript checking
npm test            # Run tests
```

## Docker Compose Setup (Optional)

For containerized local development:

```bash
# From project root
docker-compose up -d

# Services:
# - Backend: http://localhost:8000 (API), http://localhost:8000/docs (Swagger)
# - Frontend: http://localhost:3000
# - ChromaDB: http://localhost:8001

# Stop services
docker-compose down
```

## Project Structure Overview

```
lecture-note-qa/
├── backend/
│   ├── app/
│   │   ├── api/           # API routes (health, documents, qa)
│   │   ├── services/      # Business logic (implement RAG pipeline)
│   │   ├── db/            # Database layer
│   │   ├── utils/         # Helper functions
│   │   ├── main.py        # FastAPI app entry
│   │   ├── config.py      # Settings
│   │   ├── schemas.py     # Pydantic models
│   │   └── models.py      # SQLAlchemy models
│   ├── tests/             # Unit tests
│   ├── requirements.txt    # Python dependencies
│   └── Makefile          # Development commands
│
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js pages (layout, page, upload, qa)
│   │   ├── components/    # React components (ready for expansion)
│   │   ├── lib/           # API client, services, store
│   │   └── types/         # TypeScript types
│   ├── package.json       # Dependencies
│   ├── tsconfig.json      # TypeScript config
│   └── tailwind.config.js # Styling config
│
├── docker-compose.yml     # Local development stack
├── .gitignore            # Git ignore rules
└── README.md             # Project documentation
```

## Next Steps: Implementing Core Features

### Phase 1: Backend RAG Pipeline (Priority)
1. **PDF Processing Service** (`backend/app/services/pdf_processor.py`)
   - Load PDFs using PyPDF2/pdfplumber
   - Chunk documents intelligently
   - Store chunks in database

2. **Embedding Service** (`backend/app/services/embeddings.py`)
   - Generate embeddings using OpenAI/SentenceTransformers
   - Index embeddings in ChromaDB
   - Handle embedding generation for queries

3. **LLM Integration Service** (`backend/app/services/llm.py`)
   - Create RAG prompt template
   - Call OpenAI/Gemini API
   - Format responses with citations

4. **Document API Implementation** (`backend/app/api/documents.py`)
   - Upload PDF → process → index → store
   - List documents
   - Delete documents with cleanup

5. **Q&A API Implementation** (`backend/app/api/qa.py`)
   - Accept questions
   - Search embeddings
   - Generate answers
   - Return with sources

### Phase 2: Frontend Enhancement
1. Real-time upload progress
2. Document management UI
3. Query history display
4. Response formatting improvements

### Phase 3: Testing & Optimization
1. Unit tests for services
2. Integration tests for APIs
3. Performance optimization
4. Error handling improvements

## Configuration Best Practices

### Environment Variables
```
Development:
- DEBUG=True
- DATABASE_URL=sqlite:///./lecture_qa.db
- CHROMA_DB_PATH=./chroma_data

Production:
- DEBUG=False
- DATABASE_URL=postgresql://...
- Use environment-specific configs
```

### API Keys
- Never commit `.env` files
- Use `.env.example` as template
- Rotate keys regularly
- Use separate keys for dev/prod

## Troubleshooting

### Backend Issues
```bash
# Clear cache
make clean

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall

# Check database
python -c "from app.db import init_db; init_db()"
```

### Frontend Issues
```bash
# Clear cache
rm -rf .next node_modules
npm install

# Check TypeScript
npm run type-check
```

## Testing the API

### Using cURL or Postman
```bash
# Health check
curl http://localhost:8000/api/health

# Access Swagger UI
# Visit: http://localhost:8000/docs
```

## Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/)
- [LangChain Documentation](https://python.langchain.com/)
- [ChromaDB Documentation](https://docs.trychroma.com/)
- [OpenAI API Reference](https://platform.openai.com/docs/)

## Getting Help

1. Check existing documentation in README.md
2. Review error messages in terminal output
3. Check API documentation at http://localhost:8000/docs
4. Review code comments in the codebase
