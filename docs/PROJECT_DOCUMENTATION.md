# Study Planner – projekt-dokumentáció

## 1. A projekt célja

A Study Planner egy böngészőből használható tanulási feladat- és határidőkezelő alkalmazás. A felhasználó feladatokat hozhat létre, határidőt, leírást és prioritást rendelhet hozzájuk, valamint módosíthatja az állapotukat. A projekt célja egy egyszerű, valódi üzleti logikával rendelkező alkalmazás és az azt ellenőrző automatizált CI/CD folyamat bemutatása.

A forráskód nyilvános GitHub repositoryban található. A GitHub Actions a main ágra történő push, a main célú pull request és a kézi indítás esetén is futtatható. A pipeline buildel, tesztel, Docker image-et készít, elindítja a konténert a GitHub-hosted runneren, majd HTTP-kérésekkel ellenőrzi a működést.

## 2. Funkcionális követelmények

- Feladat létrehozása, listázása, lekérése, módosítása és törlése.
- Cím, leírás, határidő és prioritás megadása.
- Állapotok: teendő (todo), folyamatban (in-progress), lezárva (done).
- Prioritások: alacsony (low), közepes (medium), magas (high).
- Összes, aktív és lezárt feladatok számlálása.
- Állapot szerinti szűrés.
- Health endpoint a futó alkalmazás ellenőrzésére.

## 3. Technológiai környezet és architektúra

| Technológia | Szerep |
|---|---|
| Node.js 22 | JavaScript futtatókörnyezet és HTTP-szerver |
| HTML, CSS, JavaScript | Böngészős felhasználói felület |
| Node.js beépített modulok | HTTP, fájlkezelés, URL-feldolgozás, UUID |
| node:test | Egységteszt-keretrendszer |
| Docker | Konténeres csomagolás és futtatás |
| GitHub | Forráskód és verziókezelés |
| GitHub Actions | Automatizált build, teszt, sandbox és artifact |

A szerveroldali HTTP-kezelést a `src/server.js` végzi. Az üzleti műveletek és validáció a `src/task-service.js` fájlban található `TaskService` osztály feladata. A felhasználói felület statikus fájljai a `public/` könyvtárban vannak.

A feladatok a futó Node.js folyamat memóriájában, egy Map adatszerkezetben tárolódnak. Az alkalmazás nem használ adatbázist, ezért újraindításkor a felvitt adatok elvesznek.

## 4. Repository-felépítés

| Útvonal | Tartalom |
|---|---|
| `src/server.js` | HTTP-szerver, API útvonalak, statikus fájlok kiszolgálása |
| `src/task-service.js` | Üzleti logika és bemenetvalidáció |
| `public/` | HTML, CSS és böngészős JavaScript |
| `tests/task-service.test.js` | Kilenc egységteszt |
| `scripts/smoke-test.sh` | HTTP-alapú működésellenőrzés |
| `.github/workflows/ci.yml` | GitHub Actions pipeline |
| `Dockerfile` | Konténer image definíció |
| `docs/` | Architektúra, futtatási útmutató, pitch és validáció |

Repository: https://github.com/csongormenes2-eng/mini-tsak-manager-cicd

## 5. Üzleti működés és API

| HTTP | Útvonal | Művelet |
|---|---|---|
| GET | `/health` | Egészségi állapot |
| GET | `/api/tasks` | Feladatok listázása |
| POST | `/api/tasks` | Új feladat létrehozása |
| GET | `/api/tasks/{id}` | Feladat lekérése |
| PUT | `/api/tasks/{id}` | Feladat módosítása |
| DELETE | `/api/tasks/{id}` | Feladat törlése |

A validáció megköveteli a nem üres, legfeljebb 120 karakteres címet, legfeljebb 500 karakteres leírást, érvényes ÉÉÉÉ-HH-NN határidőt, valamint az engedélyezett prioritás- és állapotértékeket. Hibás bemenetnél az API 400-as, nem létező feladatnál 404-es HTTP-választ ad.

## 6. Tesztelés

A projekt a Node.js beépített `node:test` keretrendszerét használja. A kilenc egységteszt ellenőrzi:

1. Új feladat létrehozása alapértelmezett állapottal.
2. Feladatok határidő szerinti listázása.
3. Feladat lekérése azonosító alapján.
4. Feladat módosítása.
5. Feladat törlése.
6. Üres cím elutasítása.
7. Túl hosszú cím elutasítása.
8. Érvénytelen prioritás elutasítása.
9. Érvénytelen határidő elutasítása.

A smoke teszt a futó konténeren keresztül ellenőrzi a `/health` végpontot, a webes felületet, majd HTTP-kérésekkel létrehoz, lekér, módosít és töröl egy feladatot. Végül ellenőrzi, hogy a törölt elem lekérése 404-es választ ad.

## 7. Docker

A Dockerfile a `node:22-alpine` alapképet használja, a munkakönyvtár `/app`, az alkalmazás a 8080-as porton figyel. A konténer a `node` felhasználóval indul, nem root jogosultsággal.

Helyi build és futtatás:

```bash
docker build -t study-planner:local .
docker run --rm -p 8080:8080 study-planner:local
```

A felület a http://localhost:8080 címen, a health endpoint a http://localhost:8080/health címen érhető el.

## 8. GitHub Actions CI/CD

A workflow fájl: `.github/workflows/ci.yml`.

Indítási események:
- push a `main` ágra;
- pull request, amelynek célága `main`;
- kézi indítás (`workflow_dispatch`).

A pipeline lépései:

1. Repository checkout.
2. Node.js 22 környezet beállítása.
3. Függőségek telepítése `npm ci` paranccsal.
4. Build/szintaxisellenőrzés `npm run build` paranccsal.
5. Egységtesztek futtatása `npm test` paranccsal.
6. Docker image build a commit SHA azonosítójával.
7. Konténer indítása a GitHub Actions runneren.
8. Health check a `/health` végponton.
9. HTTP smoke teszt a fő funkciókra.
10. Main push esetén a Docker image TAR állományának feltöltése GitHub Actions artifactként, 90 napos megőrzéssel.
11. ZIP-csomag készítése a teljes forráskódból és konfigurációkból, majd feltöltése GitHub Actions artifactként, szintén 90 napos megőrzéssel.
12. Konténer leállítása és eltávolítása.

## 9. A futások bizonyítékai

A GitHub Actions futási eredményei közvetlenül megtekinthetők:

- [#1 – automatikus push futás](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48868513268)
- [#2 – kézi indítás](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48868914072)
- [#4 – teljes projekt-dokumentáció feltöltése](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48871157087)
- [#5 – README frissítése](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48871175962)

A GitHub Actions felületén a felsorolt futások sikeres (success) eredménnyel zárultak. A pipeline frissített változata a Docker image mellett külön letölthető forráskód- és konfigurációs ZIP-csomagot is készít. Az első futás részletes naplója alapján:
- a build/szintaxisellenőrzés sikeres;
- 9 egységteszt sikeres, 0 sikertelen;
- a Docker image elkészült;
- a konténer elindult a runneren;
- a health check `{"status":"ok","service":"study-planner"}` választ adott;
- a smoke teszt PASS eredménnyel zárult;
- a Docker image artifact feltöltése sikeres volt.

A feltöltött artifact neve a commit SHA-t tartalmazza. A korábbi image artifact mérete 61 830 152 bájt volt. A jelenlegi workflow a Docker image és a forráscsomag artifactjait 90 napig őrzi meg.

A frissített pipeline #9 futásában mindkét artifact feltöltése sikeres volt:
- Docker image: `study-planner-image-3d3e5802dedab98731a99cdce5ee0440e0272131`.
- Teljes forráskód és konfigurációk: `study-planner-source-3d3e5802dedab98731a99cdce5ee0440e0272131`.

A két csomag a [#9 futás oldalán](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/49257268860) az Artifacts résznél tölthető le.

## 10. Sandbox és telepítési hatókör – fontos pontosítás

A workflow a Docker image-et a GitHub Actions runneren elindítja, és a működését valódi HTTP-kérésekkel ellenőrzi. Ez a feladatkiírásban szereplő CI-sandbox telepítést és annak ellenőrzését valósítja meg.

A runner és a konténer a workflow végén leáll, ezért ez **nem állandó, nyilvánosan elérhető webes hosting**, és nem állítjuk, hogy a konténer a GitHub Actions futásán kívül is folyamatosan fut. Külső felhőplatformra történő tartós deployment nincs beállítva. Ha az oktató a CI-sandboxon túl külön, állandó felhős szolgáltatást is elvár, az további feladat lenne.

## 11. Biztonság, korlátok és továbbfejlesztés

Biztonsági szempontok:
- a Docker-konténer nem root felhasználóval fut;
- a workflow csak `contents: read` jogosultságot kér;
- a bemeneteket az üzleti réteg validálja;
- a statikus fájlok kiszolgálása a `public` könyvtárra korlátozott.

Korlátok:
- nincs tartós adatbázis;
- nincs felhasználói hitelesítés;
- a CI-sandbox nem állandó hosting;
- az adatok nem oszthatók meg több alkalmazáspéldány között.

Lehetséges továbbfejlesztések: SQLite vagy más adatbázis bevezetése, hitelesítés, tartós felhős deployment, valamint további integrációs és böngészőtesztek.

## 12. Reprodukálás

Helyi futtatáshoz Node.js 22 szükséges:

```bash
git clone https://github.com/csongormenes2-eng/mini-tsak-manager-cicd.git
cd mini-tsak-manager-cicd
npm ci
npm run build
npm test
npm start
```

A böngészőben: http://localhost:8080

Dockeres ellenőrzés:

```bash
docker build -t study-planner:local .
docker run --rm -p 8080:8080 study-planner:local
curl -fsS http://localhost:8080/health
bash scripts/smoke-test.sh http://localhost:8080
```

## 13. Összegzés

A Study Planner egy működő, kis méretű tanulási feladatkezelő alkalmazás, amelyhez automatizált build-, tesztelési és konténeres sandbox folyamat készült. A sikeres GitHub Actions futások igazolják a kilenc egységteszt teljesülését, a Docker image elkészítését, a konténer elindítását, a health checket, a CRUD smoke tesztet és az artifact feltöltését. A dokumentáció külön jelzi, hogy az alkalmazás memóriában tárolja az adatokat, a CI-sandbox pedig csak a workflow idejére él.
