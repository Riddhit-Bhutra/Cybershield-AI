#!/usr/bin/env bash
# Starts all 3 services (run setup steps from README first). Ctrl+C stops everything.
cd "$(dirname "$0")"
(cd ml-service && python3 App.py) & 
(cd server && npm start) &
(cd client && npm run dev) &
trap 'kill 0' INT TERM
wait
