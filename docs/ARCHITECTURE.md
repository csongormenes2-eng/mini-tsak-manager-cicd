# Architektúra

## Cél
A Study Planner egy egyszerű, böngészőből használható tanulási feladat- és határidőkezelő. A projekt fő célja egy teljes, reprodukálható CI-folyamat bemutatása.

## Fő összetevők
- **Node.js 22:** HTTP-szerver és alkalmazáslogika, külső futásidejű csomag nélkül.
- **TaskService:** feladatok létrehozása, listázása, módosítása, törlése és validálása.
- **HTML/CSS/JavaScript:** statikus böngészős kezelőfelület.
- **node:test:** beépített tesztkeretrendszer.
- **Docker:** az alkalmazás reprodukálható csomagolása.
- **GitHub Actions:** automatikus build, teszt, konténerindítás és HTTP smoke teszt.

## Adatmodell
Egy feladat mezői: azonosító (UUID), cím, leírás, határidő, prioritás, állapot és létrehozás időpontja. A prioritás értékei: low, medium, high. Az állapot értékei: todo, in-progress, done.

## API
| Metódus | Útvonal | Leírás |
|---|---|---|
| GET | /health | Egészségi állapot |
| GET | /api/tasks | Feladatok listája |
| POST | /api/tasks | Új feladat létrehozása |
| GET | /api/tasks/{id} | Egy feladat lekérése |
| PUT | /api/tasks/{id} | Feladat módosítása |
| DELETE | /api/tasks/{id} | Feladat törlése |

## CI/CD adatút
Git push vagy pull request → GitHub Actions → npm ci → build/syntax check → unit tesztek → Docker image → konténer indítása a runneren → health check → CRUD smoke teszt → image artifact feltöltése main push esetén.

## Korlátok
A jelenlegi verzió memóriában tárolja az adatokat, ezért a konténer újraindítása vagy a futó példány megszűnése adatvesztést okoz. Nincs felhasználói hitelesítés vagy központi adatbázis. A GitHub Actions sandbox a workflow futásának végén megszűnik; ez nem állandó publikus hosting.
