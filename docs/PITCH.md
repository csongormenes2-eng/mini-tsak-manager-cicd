# Elevator pitch (kb. 1 perc)

A projektem neve Study Planner. Ez egy egyszerű tanulási feladatkezelő alkalmazás, amelyben feladatokat tudok létrehozni, határidőt és prioritást rendelni hozzájuk, valamint nyomon követni az állapotukat.

A projekt fő célja nemcsak maga az alkalmazás, hanem az, hogy a fejlesztéstől a tesztelésig és a konténeres futtatásig automatizált folyamatot építsek köré.

A forráskód GitHubon található. Ha változtatást töltök fel a main ágra, a GitHub Actions automatikusan ellenőrzi a kódot, lefuttatja az egységteszteket, elkészíti a Docker image-et, majd elindítja az alkalmazást egy elkülönített CI-környezetben.

Ezután a pipeline HTTP-kérésekkel ellenőrzi, hogy az alkalmazás valóban elindult-e, és a legfontosabb műveletek, például a feladat létrehozása, módosítása és törlése megfelelően működnek-e.

Sikeres main ági futás esetén a Docker image letölthető artifactként is elérhető. Így a projektben a kódellenőrzés, a tesztelés, a konténerizáció és a sandbox telepítés egyetlen automatizált folyamat része.
