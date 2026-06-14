# System Architecture

This document outlines the overall folder structure, data flow, containerization, and configuration of the Business Software Consultancy Platform.

## Directory Structure

```
consultancy-platform/
├── backend/
│   ├── apps/
│   │   ├── blog/          # Blog post model, API views, and serializers
│   │   ├── contacts/      # Contact/Audit form submissions and validation
│   │   ├── core/          # Dynamic site profile, robots.txt, sitemap.xml, & seeder
│   │   ├── projects/      # Portfolio projects catalog and API
│   │   └── testimonials/  # Client testimonials and ratings API
│   ├── config/            # Django project configurations (settings, urls, asgi, wsgi)
│   ├── Dockerfile
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable UI components (Hero, Cards, ContactForm, Section)
│   │   ├── hooks/         # Custom React hooks (useApi for data fetching/fallbacks)
│   │   ├── layouts/       # Main layout wrapper with navigation and footer
│   │   ├── pages/         # Page components (Home, Projects, Blog, Contact, About, Services)
│   │   ├── services/      # Axios/fetch API wrappers (api.ts calling Django endpoints)
│   │   ├── styles/        # CSS styles and Tailwind config imports
│   │   ├── types/         # TypeScript definitions matching backend schemas
│   │   └── utils/         # Helper functions (SEO management, fallback data)
│   ├── Dockerfile
│   ├── nginx.conf         # Frontend server block configuration
│   ├── package.json
│   ├── tailwind.config.ts
│   └── vite.config.ts
├── docker-compose.yml     # Local orchestration of frontend, backend, and postgres
└── docker-compose.prod.yml# Production overrides for docker compose
```

## Data Flow

The project is built as a Decoupled Single Page Application (SPA):
1. **Frontend Application**: The React SPA runs in the client browser, served by Vite in development or Nginx in production.
2. **API Layer**: The frontend fetches database records asynchronously from the Django backend running on Port 8000. It queries endpoints like `/api/site/`, `/api/projects/`, `/api/blogs/`, etc.
3. **Fallback System**: In case the API is offline or during initial load, the frontend utilizes pre-configured static fallback data (`frontend/src/utils/fallbacks.ts`) to ensure a resilient user experience.
4. **Database**: The Django backend writes and reads data from a **PostgreSQL 16** database.

## Environment Configuration

The application expects variables defined in `.env` (copied from `.env.example`):
* `DEBUG`: Set to `True` for Django local debug logs.
* `SECRET_KEY`: Django cryptographic key.
* `ALLOWED_HOSTS`: List of domains Django allows requests from.
* `CORS_ALLOWED_ORIGINS`: Allowed client domains to resolve CORS block.
* `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`: Credentials for the PostgreSQL server.
* `VITE_API_BASE_URL`: Injected into the frontend container to target the API url.
* `VITE_SITE_URL` / `SITE_URL`: Root site url used for canonical links and sitemap generators.

## Setup and Startup

1. Copy `.env.example` to `.env`.
2. Start containers:
   ```bash
   docker compose up --build
   ```
3. Initialize superuser:
   ```bash
   docker compose exec backend python manage.py createsuperuser
   ```
4. Seeding: A startup seeder (`seed_demo`) runs to populate realistic project, blog, and testimonial content in the database.
