FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY SystemInfo.csproj .
RUN dotnet restore
COPY Program.cs .
RUN dotnet publish -c Release -o /out --no-restore

FROM mcr.microsoft.com/dotnet/runtime:8.0
WORKDIR /app
ENV APP_NAME=SystemInfo
COPY --from=build /out .
ENTRYPOINT ["dotnet", "SystemInfo.dll"]
