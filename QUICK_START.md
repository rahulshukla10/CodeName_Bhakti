# Quick Start Guide - Bhakti Hub

## Prerequisites

Before starting, ensure you have installed:

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js 20+](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop)
- [Git](https://git-scm.com/)

## 1. Clone the Repository

```bash
git clone <repository-url>
cd CodeName_Bhakti
```

## 2. Start Docker Services

Start all required services (PostgreSQL, Redis, MongoDB, RabbitMQ):

```bash
cd docker
docker-compose up -d
```

This will start:
- PostgreSQL on `localhost:5432`
- Redis on `localhost:6379`
- MongoDB on `localhost:27017`
- RabbitMQ on `localhost:5672` (Management UI: `http://localhost:15672`)

## 3. Setup Backend

### Update Connection String

Edit `backend/BhaktiHub.API/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=BhaktiHub;Username=postgres;Password=postgres123"
  }
}
```

### Run Backend

```bash
cd backend/BhaktiHub.API
dotnet restore
dotnet run
```

The API will be available at:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`
- Swagger UI: `https://localhost:5001/swagger`

## 4. Setup Mobile App

```bash
cd mobile
npm install
npx expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

### Configure API URL

Create `mobile/.env`:
```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

## 5. Setup Web App

```bash
cd web
npm install
npm run dev
```

The web app will be available at `http://localhost:3000`

### Configure API URL

Create `web/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

## 6. Run Database Migrations

Once the backend is running, you'll need to create the database schema. For now, the DbContext is configured but migrations need to be created:

```bash
cd backend/BhaktiHub.API
dotnet ef migrations add InitialCreate --project ../BhaktiHub.Infrastructure
dotnet ef database update
```

(Note: You may need to install EF Core tools first: `dotnet tool install --global dotnet-ef`)

## Development Workflow

### Backend Development

1. Make changes to entities/controllers
2. Create migrations: `dotnet ef migrations add MigrationName`
3. Update database: `dotnet ef database update`
4. Test with Swagger UI

### Frontend Development

1. Start backend API first
2. Start mobile/web app
3. Make changes - hot reload is enabled
4. Test on device/emulator/browser

## Troubleshooting

### Port Already in Use

- Backend: Change port in `launchSettings.json`
- Web: Change port in `vite.config.ts`
- Docker: Change ports in `docker-compose.yml`

### Database Connection Issues

- Ensure Docker containers are running: `docker ps`
- Check connection string matches Docker service names/ports
- Verify database credentials

### Mobile App Not Connecting to API

- Use your computer's local IP instead of `localhost`
- Ensure phone and computer are on same network
- Check firewall settings

### Common Commands

```bash
# Stop Docker services
cd docker && docker-compose down

# View Docker logs
docker-compose logs -f

# Reset database (⚠️ deletes all data)
docker-compose down -v
docker-compose up -d
```

## Next Steps

1. Implement OTP service (SMS provider integration)
2. Configure JWT token generation
3. Set up payment gateway credentials
4. Configure Cloudinary for video uploads
5. Add Google Maps API key
6. Implement command/query handlers

See `PROJECT_SUMMARY.md` for complete feature checklist.

## Getting Help

- Check `docs/API.md` for API documentation
- Review `docs/ARCHITECTURE.md` for system design
- See `CONTRIBUTING.md` for development guidelines

