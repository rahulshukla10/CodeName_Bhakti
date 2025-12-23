# Bhakti Hub Architecture Documentation

## System Overview

Bhakti Hub is a comprehensive religious/spiritual platform with three main components:
1. **Backend API** - .NET 10 Web API
2. **Mobile App** - React Native with Expo
3. **Web App** - React with Vite

## Backend Architecture

### Clean Architecture Layers

```
BhaktiHub.API (Presentation)
    ↓
BhaktiHub.Application (Business Logic)
    ↓
BhaktiHub.Domain (Core Entities)
    ↑
BhaktiHub.Infrastructure (External Dependencies)
```

### CQRS Pattern

- **Commands**: Write operations (Create, Update, Delete)
- **Queries**: Read operations (Get, List, Search)
- **MediatR**: Handles command/query routing

### Database Design

- **SQL Server/PostgreSQL**: Primary relational database
- **MongoDB**: Document store for video metadata
- **Redis**: Distributed caching
- **Elasticsearch**: Full-text search for mandirs/events

### Key Patterns

- **Repository Pattern**: Data access abstraction
- **Unit of Work**: Transaction management
- **Dependency Injection**: Loose coupling
- **JWT Authentication**: Token-based security

## Frontend Architecture

### Mobile App (React Native)

- **Expo Router**: File-based routing
- **Zustand**: Global state management
- **React Query**: Server state caching
- **i18next**: Multi-language support

### Web App (React)

- **React Router**: Client-side routing
- **Zustand**: Global state (auth, location)
- **TanStack Query**: API state management
- **TailwindCSS**: Utility-first styling

## Data Flow

### Authentication Flow

1. User enters phone number
2. Backend sends OTP via SMS
3. User verifies OTP
4. Backend returns JWT tokens
5. Frontend stores tokens
6. Subsequent requests include token in headers

### Donation Flow

1. User initiates donation
2. Backend creates order with payment gateway
3. User completes payment
4. Payment gateway sends webhook
5. Backend updates donation status
6. Receipt generated and stored

### Video Upload Flow

1. User records/uploads video
2. Video uploaded to Cloudinary
3. Metadata saved to MongoDB
4. Status set to "Pending"
5. Admin reviews and approves/rejects
6. Approved videos appear in feed

## Security

- JWT tokens for authentication
- Role-based access control (RBAC)
- HTTPS for all communications
- Input validation and sanitization
- SQL injection prevention (EF Core)
- XSS protection
- CORS configuration

## Scalability

- Horizontal scaling with Docker/Kubernetes
- Redis for session/cache distribution
- CDN for static assets and videos
- Database read replicas
- Message queue for async operations
- Elasticsearch for search scaling

## Deployment

- **Backend**: Docker containers on Azure/AWS
- **Frontend**: Static hosting (Azure Static Web Apps / S3 + CloudFront)
- **Mobile**: App Store / Play Store
- **Database**: Managed services (Azure SQL / RDS)
- **Cache**: Redis Cloud / Azure Cache
- **Storage**: Azure Blob Storage / S3

## Monitoring

- Application Insights / CloudWatch
- Log aggregation (Serilog)
- Error tracking
- Performance metrics
- User analytics

