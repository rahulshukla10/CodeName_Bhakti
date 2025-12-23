# Bhakti Hub Backend API

.NET 10 Web API with Clean Architecture and CQRS pattern.

## Project Structure

```
backend/
├── BhaktiHub.API/              # Web API layer (Controllers, Program.cs)
├── BhaktiHub.Application/      # Application layer (Commands, Queries, DTOs)
├── BhaktiHub.Domain/           # Domain layer (Entities, Enums)
└── BhaktiHub.Infrastructure/   # Infrastructure layer (DbContext, External services)
```

## Prerequisites

- .NET 10 SDK
- SQL Server 2022 or PostgreSQL 15+
- Redis 7.x
- RabbitMQ (optional, for message queue)

## Setup

1. Update connection strings in `appsettings.json`
2. Run migrations to create database schema
3. Configure JWT settings in `appsettings.json`
4. Set up external service API keys (Google Maps, Cloudinary, Payment gateways)

## Run

```bash
cd BhaktiHub.API
dotnet run
```

API will be available at `https://localhost:5001` or `http://localhost:5000`

Swagger UI: `https://localhost:5001/swagger`

## Architecture

- **Clean Architecture**: Separation of concerns across layers
- **CQRS**: Command Query Responsibility Segregation using MediatR
- **JWT Authentication**: Token-based authentication
- **Entity Framework Core**: ORM for database access
- **Redis**: Distributed caching
- **RabbitMQ**: Message queue for async operations

## API Endpoints

See Swagger documentation for complete API reference.

Key endpoints:
- `/api/auth/*` - Authentication
- `/api/mandirs/*` - Mandir operations
- `/api/events/*` - Event management
- `/api/donations/*` - Donation processing
- `/api/videos/*` - Short video features
- `/api/admin/*` - Admin operations

