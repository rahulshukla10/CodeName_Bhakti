# Contributing to Bhakti Hub

## Development Setup

### Prerequisites

- .NET 10 SDK
- Node.js 20+
- Docker and Docker Compose
- SQL Server 2022 or PostgreSQL 15+
- Redis 7.x

### Backend Setup

```bash
cd backend
dotnet restore
dotnet build
dotnet run --project BhaktiHub.API
```

### Frontend Web Setup

```bash
cd web
npm install
npm run dev
```

### Frontend Mobile Setup

```bash
cd mobile
npm install
npx expo start
```

### Docker Setup

```bash
cd docker
docker-compose up -d
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379
- MongoDB on port 27017
- RabbitMQ on port 5672 (management UI: 15672)

## Coding Standards

### Backend (C#)

- Follow C# naming conventions
- Use async/await for all I/O operations
- Implement proper error handling
- Add XML documentation comments
- Write unit tests for business logic

### Frontend (TypeScript/React)

- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Implement proper error boundaries
- Write tests for critical paths

## Git Workflow

1. Create a feature branch from `develop`
2. Make your changes
3. Write/update tests
4. Commit with descriptive messages
5. Push and create a pull request
6. Address review feedback
7. Merge after approval

## Commit Messages

Follow conventional commits format:

```
feat: add donation receipt generation
fix: resolve OTP verification timeout
docs: update API documentation
refactor: improve video upload handler
test: add unit tests for auth service
```

## Pull Request Guidelines

- Keep PRs focused and small
- Include description of changes
- Reference related issues
- Ensure all tests pass
- Update documentation if needed

## Testing

### Backend Tests

```bash
dotnet test
```

### Frontend Tests

```bash
cd web && npm test
cd mobile && npm test
```

## Questions?

Feel free to open an issue or contact the maintainers.

