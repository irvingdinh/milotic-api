# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Milotic API is a NestJS-based REST API providing AI-powered text processing capabilities. It integrates OpenAI's GPT models with Firebase authentication and Redis caching for throttling.

## Essential Commands

### Development
```bash
pnpm run start:dev    # Start development server with hot reload
pnpm run build        # Build the application
pnpm run start:prod   # Start production server
```

### Testing
```bash
pnpm run test         # Run unit tests
pnpm run test:watch   # Run tests in watch mode
pnpm run test:cov     # Run tests with coverage
```

### Code Quality
```bash
pnpm run lint         # Lint and fix code
pnpm run format       # Format code with Prettier
```

## Architecture

### Module Structure
- **AppModule**: Root module that imports ApiModule and CoreModule
- **CoreModule**: Infrastructure layer - configuration, caching, external services (Firebase, Prisma, OpenAI)
- **ApiModule**: API layer - controllers and services for endpoints

### API Endpoints
1. **POST /api/v1/applications/ask**: Quick AI responses with minimal words (max 254 chars input)
2. **POST /api/v1/applications/rewrite**: Text rewriting for correctness and clarity (max 1000 chars input)

Both endpoints require Firebase authentication and implement 30-second throttling per user.

### Key Services
- **OpenAIService** (`src/core/services/openai.service.ts`): Handles GPT-5-nano model interactions with streaming responses
- **FirebaseService** (`src/core/services/firebase.service.ts`): Manages authentication via ID tokens
- **PrismaService** (`src/core/services/prisma.service.ts`): Database ORM layer with MySQL
- **CacheService** (`src/core/services/cache.service.ts`): Redis-based caching for request throttling

## Development Guidelines

### Adding New Endpoints
1. Create controller in `src/api/controllers/[feature]/[action]/`
2. Add corresponding service if needed in `src/api/services/`
3. Use Joi for input validation schemas
4. Implement Firebase authentication guard
5. Add throttling if applicable
6. Write integration tests in `test/`

### Database Changes
1. Modify `prisma/schema.prisma`
2. Run `npx prisma migrate dev` to create migration
3. Run `npx prisma generate` to update client

### Environment Variables
Required in `.env` (see `.env.example`):
- `DATABASE_URL`: MySQL connection string
- `REDIS_URL`: Redis connection for caching
- `FIREBASE_SERVICE_ACCOUNT`: Firebase admin credentials (JSON string)
- `OPENAI_API_KEY`: OpenAI API key
- `PORT`: Server port (default: 8000)

### Testing Approach
- Unit tests for individual services and utilities
- Integration tests for full API endpoint flows
- Use Jest with TypeScript support
- Mock external services (OpenAI, Firebase) in tests

## Important Patterns

### Streaming Responses
Both API endpoints use Server-Sent Events (SSE) for streaming AI responses. Controllers return observables that emit chunks as they arrive from OpenAI.

### Request Throttling
Implemented via cache keys: `throttle:${firebaseUserId}:${endpoint}` with 30-second TTL in Redis.

### Error Handling
- Use NestJS built-in exceptions (BadRequestException, UnauthorizedException)
- Validate inputs with Joi schemas before processing
- Log errors appropriately for debugging

## Technology Stack
- **Framework**: NestJS v11 with Express
- **Language**: TypeScript v5.7
- **Database**: MySQL with Prisma ORM v6
- **AI**: OpenAI GPT-5-nano
- **Auth**: Firebase Admin SDK v13
- **Caching**: Redis via cache-manager
- **Package Manager**: pnpm