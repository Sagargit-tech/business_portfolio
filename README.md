# Business Software Consultancy Platform

Production-ready portfolio and lead-generation platform for Sagar Kumar Sadana, positioned as a Python and Django developer building custom business software.

## Stack

- React, TypeScript, Vite, Tailwind CSS, Framer Motion
- Django, Django REST Framework, PostgreSQL
- Docker and Docker Compose

## Start

```bash
cp .env.example .env
docker compose up --build
```

Frontend: http://localhost:5173  
Backend API: http://localhost:8000/api  
Admin: http://localhost:8000/admin

Create an admin user:

```bash
docker compose exec backend python manage.py createsuperuser
```

## APIs

- `GET /api/projects/` with search, category, featured, ordering, pagination
- `GET /api/blogs/` with search, tag, ordering, pagination
- `GET /api/testimonials/`
- `POST /api/contact/`
- `GET /api/site/`
- `GET /sitemap.xml`
- `GET /robots.txt`

Demo content is idempotently seeded on container startup.

## Production Deployment

Use PostgreSQL through Docker Compose. The default Docker setup already runs `postgres:16-alpine`; set production values in `.env` before deployment.

Recommended server flow:

```bash
git clone <your-repo-url> consultancy-platform
cd consultancy-platform
cp .env.example .env
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d
```

Required GitHub Actions secrets for automated VPS deploy:

- `SERVER_HOST`
- `SERVER_USER`
- `SERVER_SSH_KEY`
- `SERVER_PROJECT_PATH`

For the domain, point an `A` record to the VPS IP, update `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `SITE_URL`, and `VITE_SITE_URL`, then put Nginx or Caddy in front of the app for HTTPS.
