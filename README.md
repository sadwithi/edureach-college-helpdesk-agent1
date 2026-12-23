# EduQuery College Help Desk

Single-page help desk for course, admission, fee, and placement questions. The React UI sends a question to an Express API, which searches a JSON knowledge base and returns the closest passages.

## Run

Backend:

```bash
cd backend
npm install
npm start
```

Frontend, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to http://localhost:5000.

## Optional Google embeddings

Copy `backend/.env.example` to `backend/.env` and set `GOOGLE_API_KEY`. Without a key, the API still answers using local similarity search over the knowledge base.

## API

`POST /api/chat`

```json
{ "message": "What is the average placement package?" }
```

```json
{ "reply": "• The average placement package is 6 LPA." }
```
