# Frontend README

This is the frontend for the Lecture Notes Q&A system built with Next.js and React.

## Features

- 📤 PDF document upload
- 🤖 AI-powered question answering
- 📊 Source citations with relevance scores
- 💾 Query history
- 🎨 Modern, responsive UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Environment Setup

```bash
cp .env.example .env.local
# Edit .env.local with your API endpoint
```

### Development

```bash
npm run dev
# Open http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

## Testing

```bash
npm test
```

## Project Structure

- `src/app/` - Next.js app directory with pages
- `src/components/` - Reusable React components
- `src/lib/` - Utilities, API client, and state management
- `src/types/` - TypeScript type definitions
- `public/` - Static assets
