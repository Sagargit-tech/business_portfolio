# Site Profile, Seeding, and SEO Module

This module manages global platform metadata (services list, pricing structure, technological capabilities), indexing optimization (sitemap, robots), and automated data seeding.

## Backend Components

### 1. Site Profile API (`apps.core.views.SiteProfileView`)
* Route: `/api/site/` (GET requests).
* Custom `APIView` that returns a static dictionary of profile data rather than database records:
  * **Professional Info:** Name (`Sagar Kumar Sadana`), email (`hello@sagarsadana.dev`), phone (`+91 98765 43210`), and positioning statement.
  * **Service Cards Data:** Services list, including titles, starting prices (in INR), and item features:
    * Custom Web Applications (starting at ₹75,000)
    * Business Process Automation (starting at ₹30,000)
    * Customer Portals (starting at ₹50,000)
    * Business Websites (starting at ₹20,000)
  * **Technologies Catalog:** Maps developer stacks into grouped categories:
    * Backend: `["Python", "Django", "Flask", "FastAPI"]`
    * Database: `["PostgreSQL"]`
    * Infrastructure: `["Docker", "Linux", "Git"]`
    * Frontend: `["React", "TypeScript", "Tailwind CSS"]`
  * **Value Propositions:** Core developer tenets (`Business-Focused Solutions`, `Scalable Architecture`, `Clean Maintainable Code`, etc.).

### 2. Seeding command (`apps.core.management.commands.seed_demo.py`)
* Management Command: `python manage.py seed_demo`
* Performs idempotent insertions using `update_or_create` to seed high-quality mock data:
  * **6 Projects** with realistic metrics (CRM, Booking System, real estate portal, etc.).
  * **3 Testimonials** displaying saved operational hours and lead quality improvements.
  * **6 Blog Posts** outlining automation decisions and why Django makes sense for businesses.

### 3. SEO indexing routes (`backend/config/urls.py`, `backend/apps/core/views.py`)
* **Robots.txt** (`/robots.txt`): Returns a text response pointing search engines to the sitemap XML URL.
* **Sitemap.xml** (`/sitemap.xml`): Dynamic XML response generator that outputs indexing endpoints with priorities and change-frequencies:
  * Home Page (`/`): Priority 1.0, changefreq weekly.
  * Projects Page (`/projects`): Priority 0.8.
  * Services Page (`/services`): Priority 0.8.
  * About Page (`/about`): Priority 0.8.
  * Blog Page (`/blog`): Priority 0.8.
  * Contact Page (`/contact`): Priority 0.8.

---

## Frontend Components

### 1. API Client Call (`services/api.ts`)
* Endpoint: `GET /api/site/`
* Data Type: `SiteProfile`

### 2. Schema Integration (`utils/seo.ts`)
* **`setSeo`**: Dynamic helper that updates the HTML document title, canonical link attributes, and OpenGraph (OG) / Twitter metadata tags automatically during route changes.
* **`injectStructuredData`**: Injects standard JSON-LD Schema syntax (`@type: ProfessionalService`) into the HTML head to improve search visibility and indexing richness on Google search pages.
* **Fallback Data**: Local `utils/fallbacks.ts` ensures rendering can proceed if requests fail.
