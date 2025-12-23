# Bhakti Hub - Complete Development Platform

A comprehensive religious/spiritual platform connecting devotees with mandirs (temples), events, donations, and short videos.

## Architecture Overview

### Backend
- **Runtime**: .NET 10 (C#)
- **Framework**: ASP.NET Core Web API
- **Architecture**: Clean Architecture + CQRS pattern
- **Authentication**: JWT tokens + OAuth 2.0
- **Message Queue**: RabbitMQ or Azure Service Bus
- **Caching**: Redis
- **Search**: Elasticsearch

### Mobile App
- **Framework**: React Native with Expo (SDK v50+)
- **Navigation**: Expo Router
- **Features**: GPS, Video playback, Push notifications

### Web App
- **Framework**: React.js 18+ with Vite
- **Styling**: TailwindCSS
- **State Management**: TanStack Query + Zustand
- **i18n**: i18next (English, Hindi, Punjabi, Marathi, Telugu, Kannada, Malayalam, Tamil)

### Databases
- **Primary**: SQL Server 2022 or PostgreSQL 15+
- **Document DB**: MongoDB (video metadata)
- **Cache**: Redis 7.x
- **Storage**: Azure Blob Storage or AWS S3

## Project Structure

```
CodeName_Bhakti/
├── backend/              # .NET 10 Backend API
├── mobile/               # React Native + Expo Mobile App
├── web/                  # React + Vite Web App
├── docker/               # Docker configurations
└── docs/                 # Documentation
```

## Getting Started

**🚀 Quick Start**: See [QUICK_START.md](QUICK_START.md) for step-by-step setup instructions.

For detailed information:
- [Project Summary](PROJECT_SUMMARY.md) - Complete overview of what's implemented
- [Backend Setup](backend/README.md) - Backend API documentation
- [Mobile App Setup](mobile/README.md) - Mobile app documentation
- [Web App Setup](web/README.md) - Web app documentation
- [API Documentation](docs/API.md) - Complete API reference
- [Architecture](docs/ARCHITECTURE.md) - System architecture details
- [Contributing](CONTRIBUTING.md) - Development guidelines

## License

Proprietary - All rights reserved

