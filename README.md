# Study Planner

Tanulási feladat- és határidőkezelő webalkalmazás Node.js 22 alapon, Docker konténerrel és GitHub Actions CI/CD folyamattal.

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
A `.github/workflows/ci.yml` workflow push, pull request és kézi indítás esetén fut. A folyamat buildel, tesztel, Docker image-et készít, elindítja azt a GitHub Actions runneren, majd HTTP smoke teszttel ellenőrzi a fő funkciókat. Main ágra történő push esetén a Docker image TAR artifactként és a teljes forráskód ZIP-csomagként is feltöltésre kerül. Mindkét artifact 90 napig érhető el a GitHub Actions futás oldalán.

## Telepítési hatókör – fontos
A jelenlegi megoldás a GitHub Actions futtatókörnyezetében ideiglenesen elindítja a Docker-konténert, majd health checkkel és CRUD smoke teszttel ellenőrzi. A konténer a workflow végén leáll. Ez automatizált CI-sandbox telepítés és ellenőrzés, **nem állandó, nyilvánosan elérhető felhős hosting**. Külső felhőplatformra történő tartós deployment nincs beállítva.

Az alkalmazás jelenleg memóriában tárolja az adatokat, ezért újraindításkor a felvitt adatok elvesznek.

## Dokumentáció
- [Teljes projekt-dokumentáció](docs/PROJECT_DOCUMENTATION.md)
- [Architektúra](docs/ARCHITECTURE.md)
- [Futtatási útmutató](docs/RUNBOOK.md)
- [Elevator pitch](docs/PITCH.md)
- [CI/CD validációs jegyzőkönyv](docs/VALIDATION.md)
