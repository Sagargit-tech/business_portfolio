# Projects Module

The Projects module manages Sagar Kumar Sadana's work portfolio, containing detailed information on solved business problems, outcomes, tech stack, and key performance metrics.

## Backend Components

### 1. Database Model (`apps.projects.models.Project`)
* **`title`** (`CharField`, max 160, unique): Name of the project.
* **`slug`** (`SlugField`, max 180, unique): SEO-friendly URL slug.
* **`category`** (`CharField`, max 40 choices): Represents project category:
  * `operations` (Operations)
  * `crm` (CRM)
  * `booking` (Booking)
  * `education` (Education)
  * `real_estate` (Real Estate)
  * `analytics` (Analytics)
* **`problem`** (`TextField`): Statement describing the client's operational issue.
* **`outcome`** (`TextField`): Description of the solution and its results.
* **`features`** (`JSONField`): Array of strings containing key application features.
* **`tech_stack`** (`JSONField`): Array of strings representing technologies used (e.g., `["Django", "React", "PostgreSQL"]`).
* **`metrics`** (`JSONField`): Dictionary of metrics achieved (e.g., `{"manual_hours_saved": "18 hrs/week"}`).
* **`is_featured`** (`BooleanField`, default `True`): Toggles homepage display.
* **`sort_order`** (`PositiveIntegerField`, default `0`): Lower values display first.

### 2. Serializer (`apps.projects.serializers.ProjectSerializer`)
* Extends `ModelSerializer` exposing all fields of the `Project` model.

### 3. API View (`apps.projects.views.ProjectViewSet`)
* Class: `ReadOnlyModelViewSet` (Read-only for public visitors).
* Route: `/api/projects/` (List and Retrieve `/api/projects/<slug>/`).
* **Filtering & Ordering Features**:
  * Filter Fields: `category`, `is_featured`
  * Search Fields: `title`, `problem`, `outcome`, `features`, `tech_stack`
  * Ordering Fields: `sort_order`, `created_at`, `title` (Default sorting is `["sort_order", "title"]`).

---

## Frontend Components

### 1. API Call (`services/api.ts`)
* Endpoint fetched: `GET /api/projects/?page_size=12`
* Data Type: `Paginated<Project>`

### 2. Interface (`types/api.ts`)
```typescript
export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  problem: string;
  outcome: string;
  features: string[];
  tech_stack: string[];
  metrics: Record<string, string>;
  is_featured: boolean;
  sort_order: number;
}
```

### 3. Pages & UI Cards (`pages/ProjectsPage.tsx`, `components/Cards.tsx`)
* **`ProjectsPage`**: Displays a list of all projects within a `<Section>` component layout.
* **`ProjectCard`**: Renders individual project details:
  * Title and category label (capitalized).
  * Problem and outcome descriptions.
  * Badges representing `tech_stack` tags.
