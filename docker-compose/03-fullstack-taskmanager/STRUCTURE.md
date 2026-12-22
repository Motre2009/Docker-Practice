# Приклад структури для Завдання 3

Після виконання завдання ваша структура має виглядати так:

```
task3-base/
├── README.md
├── .env                              # ← створити
├── .gitignore                        # ← створити
├── docker-compose.yml                # ← створити
├── docker-compose.override.yml       # ← створити
├── backend/
│   ├── .gitignore
│   ├── .dockerignore                 # ← створити
│   ├── Dockerfile                    # ← створити
│   ├── Dockerfile.dev                # ← створити
│   └── src/
│       ├── Data/
│       │   └── AppDbContext.cs
│       ├── Migrations/
│       │   ├── 20260507000000_InitialCreate.cs
│       │   ├── 20260507000000_InitialCreate.Designer.cs
│       │   └── AppDbContextModelSnapshot.cs
│       ├── Models/
│       │   └── TaskItem.cs
│       ├── Program.cs
│       ├── TaskApi.csproj
│       ├── appsettings.json
│       └── appsettings.Development.json
└── frontend/
    ├── .gitignore
    ├── .dockerignore                 # ← створити
    ├── .env.example
    ├── Dockerfile                    # ← створити
    ├── Dockerfile.dev                # ← створити
    ├── nginx.conf                    # ← створити (для production)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── TaskForm.jsx
        │   ├── TaskItem.jsx
        │   └── TaskList.jsx
        └── services/
            └── taskService.js
```

## Файли, які потрібно створити

### 1. `.env` (root)
```env
DB_PASSWORD=your_secure_password
POSTGRES_DB=taskdb
VITE_API_URL=http://localhost:5000/api
```

### 2. `docker-compose.yml` (root)
Базова production конфігурація з усіма сервісами.

### 3. `docker-compose.override.yml` (root)
Development override з bind mounts та dev налаштуваннями.

### 4. `backend/Dockerfile`
Multi-stage build для production.

### 5. `backend/Dockerfile.dev`
Development образ з `dotnet watch`.

### 6. `backend/.dockerignore`
```
bin/
obj/
*.user
*.suo
.vs/
Dockerfile*
.git
.gitignore
```

### 7. `frontend/Dockerfile`
Multi-stage build: npm build + nginx.

### 8. `frontend/Dockerfile.dev`
Development образ з Vite dev server.

### 9. `frontend/.dockerignore`
```
node_modules/
dist/
.env
.env.local
Dockerfile*
.git
.gitignore
```

### 10. `frontend/nginx.conf`
Nginx конфігурація для production frontend.

### 11. `.gitignore` (root)
```
.env
.DS_Store
```

## Команди для перевірки

```bash
# Production режим
docker compose up --build

# Development режим
docker compose -f docker-compose.yml -f docker-compose.override.yml up

# Перевірка healthchecks
docker compose ps

# Перевірка логів міграцій
docker compose logs migrations

# Перевірка API
curl http://localhost:5000/api/tasks
curl http://localhost:5000/health

# Перевірка frontend
open http://localhost:3000
```

## Важливі моменти

1. **Міграції** мають запускатися автоматично через окремий сервіс з `restart: "no"`
2. **Healthchecks** для db, api, та frontend
3. **depends_on** з умовами: `service_healthy` та `service_completed_successfully`
4. **Named volume** для PostgreSQL даних
5. **Bind mounts** тільки в override файлі
6. **Multi-stage builds** для мінімізації розміру production образів
7. **Environment variables** через .env файл
8. **CORS** налаштований у backend для frontend
