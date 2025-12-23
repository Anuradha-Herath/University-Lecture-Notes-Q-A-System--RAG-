.PHONY: help install dev test lint format clean

help:
	@echo "Lecture Notes Q&A Backend Commands"
	@echo "===================================="
	@echo "make install   - Install dependencies"
	@echo "make dev       - Run development server"
	@echo "make test      - Run tests"
	@echo "make lint      - Run linting"
	@echo "make format    - Format code"
	@echo "make clean     - Clean cache/build files"
	@echo "make db-init   - Initialize database"

install:
	pip install -r requirements.txt

dev:
	uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

test:
	pytest tests/ -v --tb=short

lint:
	flake8 app tests --max-line-length=120
	mypy app --ignore-missing-imports

format:
	black app tests --line-length=120
	isort app tests

clean:
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	find . -type d -name "*.egg-info" -exec rm -rf {} + 2>/dev/null || true
	rm -rf .pytest_cache
	rm -rf .mypy_cache
	rm -rf .coverage
	rm -rf htmlcov

db-init:
	python -c "from app.db import init_db; init_db(); print('Database initialized')"
