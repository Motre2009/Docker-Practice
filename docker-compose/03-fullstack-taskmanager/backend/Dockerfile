FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY src/TaskApi.csproj .
RUN dotnet restore
COPY src/ .
RUN dotnet publish -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS migrations
RUN dotnet tool install --tool-path /tools dotnet-ef --version 8.0.4
ENV PATH="/tools:${PATH}"
WORKDIR /src
COPY src/ .
RUN dotnet restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS final
RUN apk add --no-cache curl
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "TaskApi.dll"]
