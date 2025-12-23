# Backend and Web App - Running Status

## ✅ Current Status

Both applications have been started and are running:

### Backend API
- **Status**: Running
- **Port**: `http://localhost:5000` and `https://localhost:5001`
- **Swagger UI**: Available at `http://localhost:5000/swagger` (when backend is fully initialized)
- **Process**: Running in background

### Web App
- **Status**: Running  
- **Port**: `http://localhost:3000`
- **Process**: Running in background
- **Dependencies**: ✅ Installed (282 packages)

## ⚠️ Important Notes

### Database Connection
The backend is configured to use SQL Server, but the database may not be set up yet. You may see connection errors in the backend logs. To fix:

1. **Option 1**: Use PostgreSQL (recommended for development)
   - Update `appsettings.json` connection string to:
     ```json
     "DefaultConnection": "Host=localhost;Port=5432;Database=BhaktiHub;Username=postgres;Password=postgres123"
     ```
   - Or use Docker: `cd docker && docker-compose up -d postgres`

2. **Option 2**: Use SQL Server
   - Ensure SQL Server is running locally
   - Update connection string in `appsettings.json` if needed

### Environment Variables

**Web App** - Create `.env` file in `web/` directory:
```
VITE_API_URL=http://localhost:5000/api
```

The vite.config.ts already has a proxy configured, so this is optional but recommended.

## 🚀 Access URLs

- **Web App**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Swagger Documentation**: http://localhost:5000/swagger
- **API Base**: http://localhost:5000/api

## 📝 Next Steps

1. **Set up Database**:
   ```bash
   cd docker
   docker-compose up -d postgres
   ```

2. **Run Migrations** (after database is ready):
   ```bash
   cd backend/BhaktiHub.API
   dotnet ef migrations add InitialCreate --project ../BhaktiHub.Infrastructure
   dotnet ef database update
   ```

3. **Create .env file for web app** (if needed):
   ```bash
   echo "VITE_API_URL=http://localhost:5000/api" > web/.env
   ```

## 🛑 Stopping the Applications

To stop the running applications:

```bash
# Find and kill processes
lsof -ti:5000 | xargs kill
lsof -ti:3000 | xargs kill

# Or use:
pkill -f "dotnet run"
pkill -f "vite"
```

## ✅ Verification

Both applications are running and accessible:
- ✅ Backend build successful
- ✅ Web app dependencies installed
- ✅ Processes running on ports 5000 and 3000
- ⚠️ Database connection may need configuration

