# Скріншоти

Усі команди виконувати з папки теми `C:\Users\admin\Projects-Docker\image-size` у Git Bash.
Назви файлів — як у списку; складати сюди, у `Screenshots/`.

## 01-multistage-images.png

Команда:

```bash
docker images | grep -E "myapp:(single|multi)"
```

Має бути видно: два рядки — `myapp:single` (`1.24GB` / `342MB`) і `myapp:multi` (`160MB` / `49.7MB`).

## 02-multistage-layers.png

Команда:

```bash
for i in myapp:single myapp:multi; do echo "$i: $(docker image inspect --format '{{len .RootFS.Layers}}' $i) layers"; done
```

Має бути видно: `myapp:single: 15 layers` і `myapp:multi: 8 layers`.

## 03-multistage-run.png

Команди:

```bash
docker run -d --name shot-single -p 8081:8080 myapp:single
sleep 3
curl -s http://localhost:8081/info; echo
docker rm -f shot-single
docker run -d --name shot-multi -p 8081:8080 myapp:multi
sleep 3
curl -s http://localhost:8081/info; echo
docker rm -f shot-multi
```

Має бути видно: обидва контейнери відповідають `{"app":"MyApp",...}` (single — Debian, multi — Alpine), помилок немає.

## 04-build-args-images.png

Команди:

```bash
docker images | grep -E "myapp:(prod|debug|net9)"
for t in prod debug net9; do
  docker run -d --name shot-arg -p 8081:8080 myapp:$t >/dev/null
  sleep 3
  echo "myapp:$t -> $(curl -s http://localhost:8081/info)"
  docker rm -f shot-arg >/dev/null
done
```

Має бути видно: `myapp:prod` 160MB/49.7MB, `myapp:debug` 322MB/92.1MB, `myapp:net9` 169MB/52.4MB; у виводі — `.NET 8.0.34` + Alpine, `.NET 8.0.34` + Debian bookworm, `.NET 9.0.23` + Alpine.

## 05-build-cache.png

Команда:

```bash
cat 03-build-cache/timings.txt; echo; cat 03-build-cache/pairs.txt
```

Має бути видно: `after-cold.log ... 20144ms`, `after-nochange.log ... 1830ms`; три пари `before` (14740 / 11687 / 12361 ms) і `after` (8134 / 7715 / 9021 ms). За бажанням додатково — `grep -E "CACHED|dotnet restore" 03-build-cache/pair-after-1.log`.

## 06-build-context.png

Команда:

```bash
grep "transferring context" 04-build-context/ctx-dirty.log 04-build-context/ctx-clean.log
du -sh 04-build-context/.git 04-build-context/bin 04-build-context/obj
```

Має бути видно: `ctx-dirty.log:#4 transferring context: 137.63MB 6.1s done`, `ctx-clean.log:#5 transferring context: 104B 0.0s done`, а також розміри `.git` 132M, `bin` 110K, `obj` 177K.

## 07-dockerhub-local-test.png

Команди (в одному вікні терміналу) і браузер:

```bash
docker run -d --name myapp-api -p 8081:8080 motrecristian09/myapp:1.0.0
sleep 3
curl -s -w " [%{http_code}]\n" http://localhost:8081/health
curl -s -w " [%{http_code}]\n" http://localhost:8081/
curl -s -w " [%{http_code}]\n" http://localhost:8081/info
docker ps --filter name=myapp-api
```

Плюс відкрити в браузері `http://localhost:8081/` і `http://localhost:8081/health` (поки контейнер працює).

Має бути видно: `{"status":"ok"} [200]`, `Hello from MyApp [200]`, `{"app":"MyApp","framework":".NET 8.0.34","os":"Alpine Linux v3.24"} [200]`, контейнер `myapp-api` з портом `0.0.0.0:8081->8080/tcp`; у браузері — `Hello from MyApp` і `{"status":"ok"}`.

Після скріншота: `docker rm -f myapp-api`.

## 08-dockerhub-login-push.png

Команди (виконуєш ти, введеш пароль/токен вручну):

```bash
docker login
docker images | grep motrecristian09/myapp
docker push motrecristian09/myapp:1.0.0
docker push motrecristian09/myapp:latest
```

Має бути видно: `Login Succeeded`, два теги з ID `6f1b9344981c`, і вивід пушу з рядками `...: digest: sha256:... size: ...` та `latest: digest: ...` (без помилок `denied`).

## 09-dockerhub-page.png

Відкрити в браузері: `https://hub.docker.com/r/motrecristian09/myapp/tags`

Має бути видно: репозиторій `motrecristian09/myapp`, теги `latest` і `1.0.0`, розмір ~50 MB (compressed), дата публікації сьогодні.

## 10-dockerhub-pull.png

Команди (після успішного пушу):

```bash
docker rmi motrecristian09/myapp:1.0.0 motrecristian09/myapp:latest
docker pull motrecristian09/myapp:1.0.0
docker run -d --name myapp-pulled -p 8081:8080 motrecristian09/myapp:1.0.0
sleep 3
curl -s http://localhost:8081/info; echo
docker rm -f myapp-pulled
```

Має бути видно: `Untagged:`/`Deleted:` для локальних тегів, потім `Pull Complete` і `Status: Downloaded newer image for motrecristian09/myapp:1.0.0`, відповідь `{"app":"MyApp","framework":".NET 8.0.34","os":"Alpine Linux v3.24"}`.

## 11-base-images.png

Команда:

```bash
docker images | grep mcr.microsoft.com/dotnet
```

Має бути видно: `sdk:8.0` 1.24GB/342MB, `aspnet:8.0` 322MB/92MB, `aspnet:8.0-alpine` 160MB/49.7MB, `runtime:8.0-alpine` 124MB/38.2MB.
