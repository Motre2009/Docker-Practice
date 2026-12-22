# Публікація motrecristian09/myapp на Docker Hub

Образ уже зібраний і перевірений локально:
`motrecristian09/myapp:1.0.0` і `motrecristian09/myapp:latest` (один і той самий ID `6f1b9344981c`).

`docker login` і `docker push` виконуєш ти (агент їх не робить).

```bash
# 1. Логін (введеш username motrecristian09 і пароль/токен вручну)
docker login

# 2. Перевірити, що теги на місці
docker images | grep motrecristian09/myapp

# 3. Пуш обох тегів
docker push motrecristian09/myapp:1.0.0
docker push motrecristian09/myapp:latest

# 4. Перевірка на Docker Hub (браузер)
#    https://hub.docker.com/r/motrecristian09/myapp
#    https://hub.docker.com/r/motrecristian09/myapp/tags

# 5. Локально видалити образ і завантажити назад (імітація іншого комп'ютера)
docker rmi motrecristian09/myapp:1.0.0 motrecristian09/myapp:latest
docker pull motrecristian09/myapp:1.0.0

# 6. Запустити скачаний образ і перевірити
docker run -d --name myapp-pulled -p 8081:8080 motrecristian09/myapp:1.0.0
curl http://localhost:8081/health
curl http://localhost:8081/info
docker rm -f myapp-pulled
```

Якщо локально треба повернути образ без мережі (він же збірка з `../app`, ~10 с):

```bash
docker build -f Dockerfile -t motrecristian09/myapp:1.0.0 -t motrecristian09/myapp:latest ../app
```
