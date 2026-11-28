# LifeLink — Blood Donor Management System

Student project built with HTML, CSS, JavaScript, Node.js, Express, and JSON file storage.

## Requirements
- Node.js (LTS)
- A browser

## Run locally
1. Extract this folder.
2. Open a terminal in this folder.
3. Run `npm install` once.
4. Run `npm start`.
5. Open `http://localhost:3000` in your browser.

## Features
- Register donors with name, age, blood group, 10-digit phone, city, and optional last donation date.
- Search by name, phone, or city; filter by blood group.
- Dashboard counts: donors, blood groups, and cities.
- Delete donor records with confirmation.
- Export donor records as CSV.
- JSON persistence in `donors.json`.

## API endpoints
- `GET /api/donors` — list donors
- `POST /api/donors` — register a donor
- `DELETE /api/donors/:id` — delete donor

## Important
Use fictional records for demos. Do not enter real donor phone numbers or sensitive personal information into a classroom demo unless authorized.
