# Twiggy Genie

Twiggy Genie is a conversational food-ordering demo. Explore restaurant menus, review dietary and allergen preferences, manage a budget-aware cart, and follow simulated deliveries.

The interface features a plum, lavender and apricot palette, a custom food illustration, light and dark themes, and responsive chat and order panels.

## Deployment links

- [Backend API](https://twiggy-genie-api-bax8.onrender.com)
- [API documentation](https://twiggy-genie-api-bax8.onrender.com/docs)
- [Health check](https://twiggy-genie-api-bax8.onrender.com/health)
- [Frontend](https://twiggy-genie-alpha-nine.vercel.app)

## Demo

The live profile editor with fictional demo details.

![Demo profile with vegetarian diet, peanut selected and a ₹750 budget](docs/screenshots/demo-profile.jpg)

## Deployment pipeline

```mermaid
flowchart LR
  Dev[Local changes] --> GitHub[GitHub main]
  GitHub --> Vercel[Vercel · Next.js frontend]
  GitHub --> Render[Render · FastAPI backend]
  Vercel --> Render
  Render --> Neon[Neon · PostgreSQL]
  Render --> Gemini[Gemini API]
```

Vercel builds `frontend/` from `main`. Render builds the backend from
`backend/`. The frontend uses the Render API URL and the backend uses the
Neon database. Check the [health endpoint](https://twiggy-genie-api-bax8.onrender.com/health)
and open the [live app](https://twiggy-genie-alpha-nine.vercel.app) after a deployment.

## Project structure

- `frontend/` — Next.js, React and TypeScript web app
- `backend/` — FastAPI, SQLAlchemy, Gemini agent and MCP server
- `backend/data/` — restaurant and dish catalogue
- `docs/` and `ARCHITECTURE.md` — architecture and project documentation

## Run locally

Requirements are Python 3.13, Node.js 20 or newer, and a Gemini API key.

In PowerShell, from the repository root, start the backend.

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```

Set `GEMINI_API_KEY` in `backend/.env`. The example uses SQLite locally and defaults to `gemini-3.5-flash-lite`. Use your own `JWT_SECRET` for deployed environments.

```powershell
python -m uvicorn app.main:app --reload
```

In a second terminal, from the repository root, start the frontend.

```powershell
cd frontend
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The local API documentation is at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs). The backend creates and seeds the local database on startup.

## Deployment

The recommended setup uses Render for the API, Vercel for the frontend and Neon Postgres for persistent data.

1. Create or select a Neon database branch and copy its connection string.
2. Create a Render Docker web service from this repository on `main`. Set the root directory to `backend`, the Dockerfile path to `dockerfile`, and the health check path to `/health`.
3. Configure the backend environment variables in Render.

   | Variable | Value |
   | --- | --- |
   | `ENVIRONMENT` | `production` |
   | `DATABASE_URL` | Neon Postgres connection string |
   | `GEMINI_API_KEY` | Your Gemini API key |
   | `GEMINI_MODEL` | `gemini-3.5-flash-lite` |
   | `GEMINI_THINKING_LEVEL` | `low` |
   | `JWT_SECRET` | A private, long random value |
   | `CORS_ORIGINS` | The deployed Vercel frontend origin |

4. Import the repository into Vercel, choose `frontend` as the root directory and set `NEXT_PUBLIC_API_URL` to the deployed Render base URL.
5. After Vercel deploys, set `CORS_ORIGINS` to its exact origin in Render and redeploy the API.
6. Check the API `/health` and `/docs` endpoints, then try Quick start, a menu search and a cart preview in the frontend.

Keep local environment files and secret values out of Git.

## Checks

```powershell
cd frontend
npm run lint
npm run build
```

Backend tests are in `backend/tests/`. Install `backend/requirements-dev.txt` and run `pytest -q` from `backend/`.

## License

See [LICENSE](LICENSE) for the terms covering original contributions in this
repository and the attribution and licensing status of the upstream project.
The ordering and delivery workflow is a simulation.
