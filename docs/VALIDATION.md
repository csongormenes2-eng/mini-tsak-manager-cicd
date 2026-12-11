# CI/CD ellenőrzési jegyzőkönyv

Ellenőrzés dátuma: 2026. december 11.

## Eredmény

A GitHub Actions **Study Planner CI/CD** workflow két alkalommal is sikeresen lefutott a `main` ágon.

- Push esemény: sikeres futás (#1), kb. 23 másodperc.
- Kézi indítás (`workflow_dispatch`): sikeres futás (#2).
- Build / szintaxisellenőrzés: sikeres.
- Egységtesztek: 9 sikeres, 0 sikertelen.
- Docker image build: sikeres.
- Konténerindítás a GitHub Actions runneren: sikeres.
- Health check: HTTP válasz `{"status":"ok","service":"study-planner"}`.
- HTTP smoke teszt: sikeres. Ellenőrizte a felületet, valamint a feladat létrehozását, lekérését, módosítását, törlését és a nem létező azonosító kezelését.

## Artifact

A push eseményhez tartozó #1 futás sikeresen feltöltötte a Docker image TAR állományt GitHub Actions artifactként.

Artifact neve: `study-planner-image-1c4384ce4c5a50da5ce6d41ec43ad60a2af5a47f`

Artifact mérete: 61 830 152 bájt (a GitHub által jelzett ZIP méret).

A kézi indítású #2 futásnál az artifact-lépések szándékosan kimaradtak, mert a workflow csak a `main` ágra érkező push eseménynél menti és tölti fel az image-et.

## Következtetés

A CI/CD folyamat build, teszt, Docker image készítés, ideiglenes runneres sandbox indítás, health check és CRUD smoke teszt lépései igazoltan működnek. A Docker image a sikeres push futás artifactjaként letölthető.

A sandbox a GitHub Actions futásának része, ezért a konténer a workflow végén leáll. Ez a megoldás automatizált CI-sandbox ellenőrzést valósít meg, nem állandó publikus hostingot.
