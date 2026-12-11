# Study Planner

Egyszerű, böngészőben futó tanulási feladat- és határidőkezelő alkalmazás, GitHub Actions CI/CD folyamattal.

## Funkciók
- Tanulási feladatok létrehozása és listázása
- Határidő, leírás és prioritás megadása
- Állapotváltás (teendő / folyamatban / lezárva)
- Feladatok törlése
- REST API és health endpoint
- Automatikus build, unit tesztek, Docker build és CI-sandbox smoke teszt

## Gyors indítás
Node.js 22 szükséges.
```bash
npm ci
npm test
npm start
```
Nyisd meg: http://localhost:8080

## Docker
```bash
docker build -t study-planner:local .
docker run --rm -p 8080:8080 study-planner:local
```

## CI/CD
A `.github/workflows/ci.yml` workflow push, pull request és kézi indítás esetén fut. A folyamat buildel, tesztel, Docker image-et készít, elindítja azt a GitHub Actions runneren, majd HTTP smoke teszttel ellenőrzi a fő funkciókat. Main ágra történő push esetén a Docker image TAR artifactként is feltöltésre kerül.

## Dokumentáció
- [Teljes projekt-dokumentáció](docs/PROJECT_DOCUMENTATION.md)
- [Architektúra](docs/ARCHITECTURE.md)
- [Futtatási útmutató](docs/RUNBOOK.md)
- [Elevator pitch](docs/PITCH.md)
- [CI/CD validációs jegyzőkönyv](docs/VALIDATION.md)

## Fontos korlát
Az alkalmazás jelenleg memóriában tárolja az adatokat. A CI-sandbox csak a workflow futása alatt él, nem állandó publikus szolgáltatás.
