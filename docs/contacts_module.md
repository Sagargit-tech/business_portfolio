# Contacts Module

The Contacts module processes prospective client submissions requesting a "Free Business Process Audit" or consultancy session. It features automated server-side client metadata capture (IP & User Agent) and validation.

## Backend Components

### 1. Database Model (`apps.contacts.models.ContactSubmission`)
* **`name`** (`CharField`, max 120): Lead's name.
* **`company`** (`CharField`, max 140, blank): Lead's organization.
* **`email`** (`EmailField`): Contact email.
* **`phone`** (`CharField`, max 30, blank): Contact phone number.
* **`current_challenge`** (`TextField`): Detailed description of the business operational challenge.
* **`budget_range`** (`CharField`, max 30 choices): Chosen project budget interval:
  * `20000_50000` (₹20,000 - ₹50,000)
  * `50000_100000` (₹50,000 - ₹1,00,000)
  * `100000_300000` (₹1,00,000 - ₹3,00,000)
  * `300000_plus` (₹3,00,000+)
  * `discuss` (Need guidance)
* **`source`** (`CharField`, max 120, blank): Referral source tracking (e.g., website contact form, blog link).
* **`ip_address`** (`GenericIPAddressField`, nullable, blank): The visitor's remote IP address.
* **`user_agent`** (`TextField`, blank): The visitor's browser user agent.
* **`is_reviewed`** (`BooleanField`, default `False`): Internal admin field indicating review state.
* **`created_at`** (`DateTimeField`, auto_now_add=True): Timestamp of form submission.
* **Meta Ordering:** `["-created_at"]`

### 2. Serializer (`apps.contacts.serializers.ContactSubmissionSerializer`)
* Fields: `["id", "name", "company", "email", "phone", "current_challenge", "budget_range", "source", "created_at"]`
* Read-only Fields: `["id", "created_at"]`
* **Validation**:
  * `validate_current_challenge`: Enforces that the challenge description is at least **20 characters** long (ignoring trailing/leading spaces), ensuring developers receive high-quality, actionable inputs.

### 3. API View (`apps.contacts.views.ContactSubmissionCreateView`)
* Class: `CreateAPIView` (Write-only submission endpoint).
* Route: `/api/contact/` (POST requests).
* **Metadata Capturing**:
  * Captures the client IP from `HTTP_X_FORWARDED_FOR` (split by comma to support reverse proxies/load balancers) or falls back to `REMOTE_ADDR`.
  * Captures the user agent from the `HTTP_USER_AGENT` header.
  * Overrides `perform_create` to attach these captured values before saving.
* **Response**: Returns a JSON object: `{"message": "Thanks. Your audit request has been received.", "submission": serializer.data}` with a `201 Created` status code.

---

## Frontend Components

### 1. API Call (`services/api.ts`)
* Endpoint: `POST /api/contact/`
* Payload interface:
  ```typescript
  export interface ContactPayload {
    name: string;
    company: string;
    email: string;
    phone: string;
    current_challenge: string;
    budget_range: string;
    source: string;
  }
  ```

### 2. UI Component (`components/ContactForm.tsx`)
* State Variables:
  * `form`: holds input values, initialized with budget range set to `"50000_100000"` (default).
  * `status`: enum `"idle" | "sending" | "sent" | "error"`.
* Validation: The text area enforces a React-side `minLength={20}` attribute matching the serializer constraint.
* User Feedback: Shows dynamic loading states ("Sending...") and success/error text boxes based on the response status.
* Embedded locations: Rendered at the bottom of the **Home Page** and on the dedicated **Contact Page**.
