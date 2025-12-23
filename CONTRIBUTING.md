# Contributing Guide

## Code Style & Best Practices

### Backend (Python)
- Use type hints for all functions
- Follow PEP 8 style guide
- Use Black for formatting (line length: 120)
- Use isort for import sorting
- Write docstrings for all public functions

### Frontend (TypeScript/React)
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Maintain component separation
- Write meaningful variable/function names

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

### Example
```
feat(rag): implement pdf chunking service

Add intelligent document chunking with configurable chunk size and overlap.
Implement recursive chunking for better context preservation.

Closes #123
```

## Testing

### Backend
```bash
pytest tests/ -v
pytest tests/test_main.py -v  # Specific test
```

### Frontend
```bash
npm test
npm test -- --watch
```

## Pull Request Process

1. Create feature branch: `git checkout -b feat/feature-name`
2. Make changes and test
3. Commit with meaningful messages
4. Push to remote
5. Create Pull Request with description
6. Address review feedback
7. Merge after approval

## Areas for Contribution

### High Priority
- [ ] RAG pipeline implementation
- [ ] PDF processing optimization
- [ ] Error handling & validation
- [ ] Comprehensive testing

### Medium Priority
- [ ] UI/UX improvements
- [ ] Performance optimization
- [ ] Documentation enhancement
- [ ] CI/CD pipeline setup

### Nice to Have
- [ ] Caching layer
- [ ] Advanced search filters
- [ ] User authentication
- [ ] Analytics
