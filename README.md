# Portfolio Portfolio 

[![Java CI with Gradle and PostgreSQL](https://github.com/OisinSD/proxy-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/OisinSD/proxy-portfolio/actions/workflows/ci.yml)

A full-stack portfolio that dynamically presents pinned projects, embeds supported live demos, and records project views in PostgreSQL.

### Live Preview 
* [Portfolio](https://portfolio-e4245.web.app/)

## Stack

- React 19 frontend
- Spring Boot 4 / Java 21 backend
- PostgreSQL
- GitHub Actions CI
- Firebase Hosting

## Local development

### PostgreSQL

Create a database and role matching `backend-pp/src/main/resources/application.properties`, or set `DB_PASSWORD`.

```sql
CREATE DATABASE "proxy-portfolio";
CREATE USER "proxy-portfolio" WITH PASSWORD 'proxyuser123';
GRANT ALL PRIVILEGES ON DATABASE "proxy-portfolio" TO "proxy-portfolio";
```

### Backend

```powershell
cd backend-pp
.\gradlew.bat bootRun
```

Set `ADMIN_STATS_API_KEY` before using `/api/admin/stats`. Send it as `X-Admin-Key`.

### Frontend

Copy `client/.env.example` to `client/.env.local` and set `REACT_APP_API_URL` to the backend origin.
If the backend runs on port `8081` because port `8080` is occupied, use `http://localhost:8081`.

```powershell
cd client
npm install
npm start
```

The frontend is available at `http://localhost:3000`.

## Portfolio content and APIs

The React client loads its portfolio content from the backend:

- `GET /api/projects` returns active project records, their descriptions, links and related project technologies/skills.
- `GET /api/skills` returns profile skills and optional logo URLs stored in the `skills` table.
- `GET /api/experiences` returns experience records, optional company logo URLs and ordered highlights.
- `POST /api/analytics/views` records live-demo launches and repository clicks.

On startup, `data.sql` adds the initial project, skill and experience content only when the corresponding records do not already exist. Edit the database records to update existing content; startup seeding intentionally does not overwrite your edits.

## Adding live project demos

Update a project's `internal_endpoint` in PostgreSQL to a public HTTPS demo URL. The frontend loads that URL directly in a sandboxed iframe, so the demo host must permit framing. Projects without live demos keep their repository URL and appear with a **Live demo coming soon** label.

The Osmium Job Tracker is initially configured with:

`https://osmium-job-tracker.netlify.app/`

## Deployment

The frontend is static, but the complete portfolio still requires a deployed backend and PostgreSQL database. The frontend calls the backend for the project list and view tracking.

### Deploy the backend

Deploy `backend-pp` as a Java 21 service on a Java host and create a managed PostgreSQL database. Configure these backend environment variables:

- `SPRING_DATASOURCE_URL`: JDBC URL, for example `jdbc:postgresql://HOST:5432/DATABASE`
- `SPRING_DATASOURCE_USERNAME`: database username
- `SPRING_DATASOURCE_PASSWORD`: database password
- `ADMIN_STATS_API_KEY`: a long random secret; send as `X-Admin-Key` when using `/api/admin/stats`

Use the host's public HTTPS backend URL for the frontend configuration below. The API CORS configuration allows local development and Firebase `web.app` / `firebaseapp.com` origins by default. Add any custom frontend domain to `CorsConfig`.

### Deploy the frontend

Create a Firebase project in the Firebase Console and install the Firebase CLI (`npm install -g firebase-tools`). Sign in with `firebase login`. The Firebase project ID is required, but you do not have to edit `.firebaserc`; pass the ID to each deploy command instead.

```powershell
cd client
$env:REACT_APP_API_URL = "https://YOUR_BACKEND_HOST"
npm ci
npm run build
cd ..
firebase deploy --only hosting --project YOUR_FIREBASE_PROJECT_ID
```

Alternatively, set the project once with `firebase use --add`, replace the placeholder in `.firebaserc`, and deploy without `--project`.

`REACT_APP_API_URL` is embedded into the frontend at build time. It must point at the public backend URL, not `localhost`, and it is not a secret. Do not put `ADMIN_STATS_API_KEY` in the React app or any `REACT_APP_*` variable.

To rebuild after changing the backend URL:

```powershell
cd client
$env:REACT_APP_API_URL = "https://YOUR_BACKEND_HOST"
npm run build
cd ..
firebase deploy --only hosting --project YOUR_FIREBASE_PROJECT_ID
```
