ARG DOTNET_VERSION=8.0
ARG BUILD_CONFIG=Release
ARG BASE_IMAGE=alpine

FROM mcr.microsoft.com/dotnet/sdk:${DOTNET_VERSION} AS build
ARG BUILD_CONFIG
WORKDIR /src
COPY . .
RUN dotnet publish -c ${BUILD_CONFIG} -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:${DOTNET_VERSION}-${BASE_IMAGE}
ENV DOTNET_ROLL_FORWARD=Major
WORKDIR /app
COPY --from=build /app/publish .
CMD ["dotnet", "MyApp.dll"]
