# Blog Module

The Blog module stores and serves educational articles geared toward helping business owners make informed software and automation decisions.

## Backend Components

### 1. Database Model (`apps.blog.models.BlogPost`)
* **`title`** (`CharField`, max 180, unique): The blog title.
* **`slug`** (`SlugField`, max 200, unique): URL path slug.
* **`excerpt`** (`TextField`): A short teaser summary of the post.
* **`content`** (`TextField`): Full body content of the article.
* **`tags`** (`JSONField`, default `list`): Array of strings containing tags (e.g., `["automation", "operations"]`).
* **`reading_time`** (`PositiveIntegerField`, default `5`): Estimated minutes to read.
* **`published_at`** (`DateField`): The official publish date.
* **`is_published`** (`BooleanField`, default `True`): Toggles visibility in queries.
* **Meta Ordering:** `["-published_at"]` (newest posts first).

### 2. Serializer (`apps.blog.serializers.BlogPostSerializer`)
* Standard `ModelSerializer` exposing all database columns.

### 3. API View (`apps.blog.views.BlogPostViewSet`)
* Class: `ReadOnlyModelViewSet` (Read-only endpoints).
* Route: `/api/blogs/` (List and Retrieve `/api/blogs/<slug>/`).
* **Filtering & Search Logic**:
  * Default Queryset: Only returns records where `is_published=True`.
  * Tag Filter: Custom `get_queryset` filtering. If query parameter `tag` is provided, filters using `Q(tags__contains=[tag]) | Q(tags__icontains=tag)`.
  * Search Fields: `title`, `excerpt`, `content`, `tags`
  * Ordering Fields: `published_at`, `title`, `reading_time`

---

## Frontend Components

### 1. API Call (`services/api.ts`)
* Endpoint fetched: `GET /api/blogs/?page_size=12`
* Data Type: `Paginated<BlogPost>`

### 2. Interface (`types/api.ts`)
```typescript
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  reading_time: number;
  published_at: string;
}
```

### 3. Pages & UI Cards (`pages/BlogPage.tsx`, `components/Cards.tsx`)
* **`BlogPage`**: Shows all available blog posts on `/blog`.
* **`BlogCard`**: Renders:
  * Reading time indicator (e.g., "5 min read").
  * Post title and short excerpt.
  * Tag badges (rendered in semi-transparent white/10 blocks).
* **Homepage Integration**: The homepage fetches and slices the top 3 latest blog posts to display as "Insights".
