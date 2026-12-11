#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${1:-http://localhost:8080}"

curl -fsS "$BASE_URL/health" | grep -q '"status":"ok"'
curl -fsS "$BASE_URL/" | grep -q 'Study Planner'

created="$(curl -fsS -X POST "$BASE_URL/api/tasks" -H 'Content-Type: application/json' -d '{"title":"CI smoke test","description":"Automatikus ellenőrzés","dueDate":"2027-01-20","priority":"high"}')"
id="$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).id))' <<< "$created")"
test -n "$id"

curl -fsS "$BASE_URL/api/tasks/$id" | grep -q '"title":"CI smoke test"'
curl -fsS -X PUT "$BASE_URL/api/tasks/$id" -H 'Content-Type: application/json' -d '{"title":"CI smoke test módosítva","description":"Frissített leírás","dueDate":"2027-01-21","priority":"medium","status":"done"}' | grep -q '"status":"done"'
curl -fsS -X DELETE "$BASE_URL/api/tasks/$id" -o /dev/null
status="$(curl -sS -o /dev/null -w '%{http_code}' "$BASE_URL/api/tasks/$id")"
test "$status" = "404"
echo "PASS: health, frontend, create, read, update, delete, not-found"
