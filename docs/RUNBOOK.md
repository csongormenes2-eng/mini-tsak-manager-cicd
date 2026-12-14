# Futtatási és ellenőrzési útmutató

## Követelmények
- Node.js 22 vagy újabb helyi futtatáshoz.
- Docker helyi konténeres futtatáshoz.
- GitHub repository a CI/CD folyamat ellenőrzéséhez.

## Helyi indítás
```bash
npm ci
npm test
npm run build
npm start
```
A böngészőben: http://localhost:8080

## Dockeres indítás
```bash
docker build -t study-planner:local .
docker run --rm -p 8080:8080 study-planner:local
```
Másik terminálban:
```bash
curl -fsS http://localhost:8080/health
bash scripts/smoke-test.sh http://localhost:8080
```

## CI/CD
A `.github/workflows/ci.yml` workflow automatikusan elindul a main ágra történő push és a main célú pull request esetén. Kézzel a GitHub Actions felületen is indítható a **Study Planner CI/CD** workflow.

Sikeres futáskor a pipeline:
1. letölti a forráskódot;
2. telepíti a Node.js 22 környezetet;
3. ellenőrzi a szintaxist és lefuttatja az egységteszteket;
4. Docker image-et épít a commit SHA azonosítójával;
5. elindítja a konténert a GitHub runneren;
6. HTTP-kérésekkel ellenőrzi a health és CRUD funkciókat;
7. main push esetén TAR artifactként feltölti a Docker image-et 90 napos megőrzéssel;
8. ZIP-csomagot készít a teljes forráskódból és konfigurációkból, majd ezt is feltölti 90 napos artifactként;
9. leállítja és eltávolítja a CI-konténert.

## Elfogadási ellenőrzés
- [ ] A GitHub Actions workflow zöld.
- [ ] Az egységtesztek sikeresek.
- [ ] A Docker image sikeresen elkészül.
- [ ] A konténer elindul és a /health 200 választ ad.
- [ ] A smoke teszt létrehozza, lekéri, módosítja és törli a feladatot.
- [ ] Main push esetén letölthető Docker image artifact keletkezik.
- [ ] Main push esetén letölthető forráskód- és konfigurációs ZIP-csomag keletkezik.

A leadás előtt a GitHub Actions tényleges futási eredményét és az artifact megjelenését a repository saját adataival kell dokumentálni.
