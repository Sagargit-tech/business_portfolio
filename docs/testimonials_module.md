# Testimonials Module

The Testimonials module is responsible for storing, organizing, and serving verified client outcomes and reviews to establish social proof.

## Backend Components

### 1. Database Model (`apps.testimonials.models.Testimonial`)
* **`client_name`** (`CharField`, max 120): Name of the client.
* **`company`** (`CharField`, max 140): Client's business or company name.
* **`role`** (`CharField`, max 120): Client's job title/role (e.g., "Operations Head").
* **`quote`** (`TextField`): Direct testimonial quote from the client.
* **`result`** (`CharField`, max 180): Summary metrics or high-level result (e.g., "18 hours saved every week").
* **`rating`** (`PositiveSmallIntegerField`, default `5`): Rating score from 1 to 5 stars.
* **`is_featured`** (`BooleanField`, default `True`): Toggles whether the review shows up.
* **`sort_order`** (`PositiveIntegerField`, default `0`): Layout order.
* **Meta Ordering:** `["sort_order", "client_name"]`

### 2. Serializer (`apps.testimonials.serializers.TestimonialSerializer`)
* Standard `ModelSerializer` exposing all fields of the `Testimonial` model.

### 3. API View (`apps.testimonials.views.TestimonialViewSet`)
* Class: `ReadOnlyModelViewSet` (Read-only public API view).
* Route: `/api/testimonials/` (List and Retrieve details).
* **Filters & Ordering**:
  * Default Queryset: Only returns reviews where `is_featured=True`.
  * Filter Fields: `is_featured`, `rating`
  * Search Fields: `client_name`, `company`, `quote`, `result`
  * Ordering Fields: `sort_order`, `rating`

---

## Frontend Components

### 1. API Call (`services/api.ts`)
* Endpoint fetched: `GET /api/testimonials/`
* Data Type: `Paginated<Testimonial>`

### 2. Interface (`types/api.ts`)
```typescript
export interface Testimonial {
  id: number;
  client_name: string;
  company: string;
  role: string;
  quote: string;
  result: string;
  rating: number;
}
```

### 3. Card Renderer (`components/Cards.tsx`)
* **`TestimonialCard`**: Renders individual testimonial blocks.
  * Displays quote text in italics wrapped with curly quotes (`“...”`).
  * Displays the client name, job title, and company in a clean metadata section.
  * Highlights the outcome metric/result in the primary brand color to emphasize positive business impact.
* **Homepage Integration**: Displayed inside a dedicated "Proof" section of the main landing page.
