# Task Manager - Base Project

Це базовий проєкт для завдання 3 з Docker Compose. Ваше завдання - створити Docker конфігурацію для цього full-stack застосунку.

## Структура проєкту

```
task3-base/
├── backend/              # ASP.NET Minimal API
│   └── src/
│       ├── Models/       # TaskItem модель
│       ├── Data/         # EF Core DbContext
│       ├── Migrations/   # Database migrations
│       ├── Program.cs    # API endpoints
│       └── TaskApi.csproj
└── frontend/             # React + Vite
    └── src/
        ├── components/   # React компоненти
        ├── services/     # API сервіси
        ├── App.jsx       # Головний компонент
        └── main.jsx
```

## Функціонал

### Backend (ASP.NET 8.0)

**API Endpoints:**
- `GET /api/tasks` - отримати всі задачі
- `GET /api/tasks/{id}` - отримати задачу за ID
- `POST /api/tasks` - створити нову задачу
- `PUT /api/tasks/{id}` - оновити задачу
- `DELETE /api/tasks/{id}` - видалити задачу
- `GET /health` - healthcheck endpoint

**База даних:** PostgreSQL з Entity Framework Core

**Модель TaskItem:**
- `Id` (int) - Primary Key
- `Title` (string, max 200) - Назва задачі
- `Description` (string, max 1000) - Опис
- `IsCompleted` (bool) - Статус виконання
- `CreatedAt` (DateTime) - Дата створення

### Frontend (React + Vite)

**Компоненти:**
- `TaskForm` - форма для створення нових задач
- `TaskList` - список всіх задач
- `TaskItem` - окремий елемент задачі з кнопками дій

**Функції:**
- Додавання нових задач
- Позначення задач як виконаних/невиконаних
- Видалення задач
- Відображення дати створення

## Ваше завдання

Створіть наступні файли для запуску цього проєкту в Docker:

1. **Backend Dockerfiles:**
   - `backend/Dockerfile` - production build
   - `backend/Dockerfile.dev` - development з hot-reload

2. **Frontend Dockerfiles:**
   - `frontend/Dockerfile` - production build з Nginx
   - `frontend/Dockerfile.dev` - development з Vite dev server

3. **Docker Compose:**
   - `docker-compose.yml` - базова конфігурація
   - `docker-compose.override.yml` - development override

4. **Environment:**
   - `.env` - environment variables

## Вимоги

Детальні вимоги дивіться у файлі `hw_docker_day6.md` (Завдання 3).

**Ключові моменти:**
- Міграції мають запускатися автоматично через окремий сервіс
- Healthchecks для всіх сервісів
- Правильна послідовність запуску через `depends_on`
- Hot-reload у development режимі
- Multi-stage builds для production
- Named volumes для PostgreSQL

## Локальний запуск (без Docker)

### Backend

```bash
cd backend/src
dotnet restore
dotnet run
# API буде доступний на http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend буде доступний на http://localhost:3000
```

**Примітка:** Для локального запуску потрібна PostgreSQL база даних. Налаштуйте connection string у `appsettings.json`.

## Connection String

Backend очікує connection string у форматі:
```
Host=db;Database=taskdb;Username=postgres;Password=your_password
```

Де `db` - це ім'я сервісу PostgreSQL у Docker Compose.

## CORS

Backend налаштований для прийому запитів з:
- `http://localhost:3000` (local development)
- `http://frontend` (Docker network)

## Підказки

1. Backend слухає на порту `8080` всередині контейнера
2. Frontend Vite dev server слухає на порту `3000`
3. Nginx у production слухає на порту `80`
4. PostgreSQL використовує стандартний порт `5432`
5. Для hot-reload потрібні bind mounts у override файлі
6. Міграції запускаються командою: `dotnet ef database update`

Успіхів! 🚀
