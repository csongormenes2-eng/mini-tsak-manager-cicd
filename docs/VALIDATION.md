# CI/CD ellenőrzési jegyzőkönyv

Ellenőrzés dátuma: 2026. december 14.

## Eredmény

A GitHub Actions **Study Planner CI/CD** workflow több alkalommal sikeresen lefutott a `main` ágon. A legutóbbi ellenőrzött futások:

- [#1 – kezdeti push](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48868513268): sikeres.
- [#2 – kézi indítás](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48868914072): sikeres.
- [#4 – projekt-dokumentáció feltöltése](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48871157087): sikeres.
- [#5 – README frissítése](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/48871175962): sikeres.
- [#9 – Docker image és forráscsomag feltöltése](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/49257268860): sikeres.

Az első futás részletes naplójában az alábbiak igazoltak:

- Build / szintaxisellenőrzés: sikeres.
- Egységtesztek: 9 sikeres, 0 sikertelen.
- Docker image build: sikeres.
- Konténerindítás a GitHub Actions runneren: sikeres.
- Health check: HTTP válasz `{"status":"ok","service":"study-planner"}`.
- HTTP smoke teszt: sikeres; ellenőrizte a felületet, valamint a feladat létrehozását, lekérését, módosítását, törlését és a nem létező azonosító kezelését.

## Artifact

A kezdeti push futás Docker image TAR állományt töltött fel. A frissített #9 futás ezen felül külön ZIP-csomagban a teljes forráskódot és konfigurációkat is közzétette.

A #9 futás artifactjai:
- Docker image: `study-planner-image-3d3e5802dedab98731a99cdce5ee0440e0272131`.
- Forráskód és konfigurációk: `study-planner-source-3d3e5802dedab98731a99cdce5ee0440e0272131`.

Mindkét csomag letölthető a [GitHub Actions #9 futás oldaláról](https://github.com/csongormenes2-eng/mini-tsak-manager-cicd/actions/runs/49257268860), az Artifacts szekcióból. A jelenlegi workflow mind a Docker image, mind a forráscsomag artifactját 90 napig őrzi meg.

## Telepítési hatókör

A sandbox a GitHub Actions futásának része. A konténer a workflow alatt elindul, HTTP-kérésekkel ellenőrizhető, majd a futás végén leáll. Ez CI-sandbox telepítés, nem állandó, publikus hosting. Külső felhőplatformra történő tartós deployment nincs beállítva.

## Következtetés

A CI/CD folyamat build, teszt, Docker image készítés, ideiglenes runneres sandbox indítás, health check és CRUD smoke teszt lépései igazoltan működnek. A Docker image a sikeres push futás artifactjaként letölthető.
