FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy csproj files and restore dependencies
COPY ["BhaktiHub.API/BhaktiHub.API.csproj", "BhaktiHub.API/"]
COPY ["BhaktiHub.Application/BhaktiHub.Application.csproj", "BhaktiHub.Application/"]
COPY ["BhaktiHub.Domain/BhaktiHub.Domain.csproj", "BhaktiHub.Domain/"]
COPY ["BhaktiHub.Infrastructure/BhaktiHub.Infrastructure.csproj", "BhaktiHub.Infrastructure/"]

RUN dotnet restore "BhaktiHub.API/BhaktiHub.API.csproj"

# Copy everything else and build
COPY . .
WORKDIR "/src/BhaktiHub.API"
RUN dotnet build "BhaktiHub.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "BhaktiHub.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "BhaktiHub.API.dll"]

