# API Documentation

## Base URL

```
http://localhost:3001/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Authentication Endpoints

### Register

- **Endpoint**: `POST /auth/register`
- **Auth**: Not required
- **Body**:

```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "name": "John Doe",
  "phone": "9876543210"
}
```

- **Response**: `201 Created`

```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "email": "user@example.com",
    "name": "John Doe",
    "phone": "9876543210",
    "role": "user"
  }
}
```

### Login

- **Endpoint**: `POST /auth/login`
- **Auth**: Not required
- **Body**:

```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

- **Response**: `200 OK` (same as register)

### Get Profile

- **Endpoint**: `GET /auth/profile`
- **Auth**: Required
- **Response**: `200 OK`

```json
{
  "_id": "...",
  "email": "user@example.com",
  "name": "John Doe",
  "phone": "9876543210",
  "role": "user",
  "preferences": {
    "states": ["Telangana", "Andhra Pradesh"],
    "jobTypes": [],
    "qualifications": [],
    "departments": []
  },
  "createdAt": "2026-01-19T10:00:00Z",
  "updatedAt": "2026-01-19T10:00:00Z"
}
```

### Update Profile

- **Endpoint**: `PUT /auth/profile`
- **Auth**: Required
- **Body**:

```json
{
  "name": "Jane Doe",
  "phone": "9876543211",
  "preferences": {
    "states": ["Telangana"],
    "jobTypes": ["Police", "Education"],
    "qualifications": ["Degree", "BTech"],
    "departments": ["Police", "Education"]
  }
}
```

- **Response**: `200 OK`

---

## Job Endpoints

### Get All Jobs

- **Endpoint**: `GET /jobs`
- **Auth**: Not required
- **Query Parameters**:
  - `state` (string): Filter by state (comma-separated: "Telangana,Andhra Pradesh")
  - `job_type` (string): Filter by type (comma-separated)
  - `department` (string): Filter by department
  - `qualification` (string): Filter by qualification (comma-separated)
  - `job_status` (string): Filter by status (Open, Upcoming, Closed)
  - `search` (string): Full-text search in title/summary
  - `page` (number): Page number (default: 1)
  - `limit` (number): Items per page (default: 20)

- **Examples**:

```
GET /jobs?state=Telangana&job_status=Open
GET /jobs?job_type=Police&page=2&limit=50
GET /jobs?search=teacher&qualification=Degree
```

- **Response**: `200 OK`

```json
{
  "jobs": [
    {
      "_id": "ObjectId",
      "job_id": "TSPSC_POLICE_001",
      "title": "Police Constable",
      "state": "Telangana",
      "department": "Police",
      "job_type": "Police",
      "qualification_required": ["10th", "12th"],
      "total_vacancies": "5000+",
      "age_limit": {
        "minimum": 18,
        "maximum": 28,
        "relaxation": "Age relaxation as per rules"
      },
      "application_fee": {
        "general": "200 INR",
        "reserved": "Free"
      },
      "important_dates": {
        "notification_release": "2026-01-15",
        "application_start": "2026-01-20",
        "application_end": "2026-02-28",
        "exam_date": "2026-04-15",
        "result_date": "NOT AVAILABLE"
      },
      "selection_process": [
        "Written Exam",
        "Physical Test",
        "Document Verification"
      ],
      "salary_details": "Pay Scale: Rs. 19,500 - 62,000",
      "official_notification_pdf": "https://...",
      "official_application_link": "https://...",
      "official_website": "https://...",
      "job_status": "Open",
      "summary": "...",
      "source_verification": { "verified": true },
      "createdAt": "2026-01-19T10:00:00Z",
      "updatedAt": "2026-01-19T10:00:00Z"
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

### Get Single Job

- **Endpoint**: `GET /jobs/:id`
- **Auth**: Not required
- **Response**: `200 OK` (single job object)

### Get Job Statistics

- **Endpoint**: `GET /jobs/stats`
- **Auth**: Not required
- **Response**: `200 OK`

```json
{
  "byState": [
    {
      "_id": "Telangana",
      "total": 45,
      "open": 20,
      "upcoming": 15,
      "closed": 10
    },
    {
      "_id": "Andhra Pradesh",
      "total": 35,
      "open": 12,
      "upcoming": 15,
      "closed": 8
    }
  ],
  "byType": [
    {
      "_id": "Police",
      "count": 15
    },
    {
      "_id": "Education",
      "count": 25
    }
  ]
}
```

### Create Job (Admin Only)

- **Endpoint**: `POST /jobs`
- **Auth**: Required (admin role)
- **Body**: (All fields from job schema)

```json
{
  "job_id": "UNIQUE_ID",
  "title": "Job Title",
  "state": "Telangana",
  "department": "Department",
  "job_type": "Police",
  "qualification_required": ["12th"],
  "total_vacancies": "1000",
  "age_limit": { "minimum": 18, "maximum": 30, "relaxation": "..." },
  "application_fee": { "general": "200", "reserved": "Free" },
  "important_dates": { ... },
  "selection_process": ["Written Exam"],
  "salary_details": "Pay Scale: ...",
  "official_notification_pdf": "https://...",
  "official_application_link": "https://...",
  "official_website": "https://...",
  "job_status": "Open",
  "summary": "..."
}
```

- **Response**: `201 Created`

### Update Job (Admin Only)

- **Endpoint**: `PUT /jobs/:id`
- **Auth**: Required (admin role)
- **Body**: (Any fields to update)
- **Response**: `200 OK`

### Delete Job (Admin Only)

- **Endpoint**: `DELETE /jobs/:id`
- **Auth**: Required (admin role)
- **Response**: `200 OK`

```json
{
  "message": "Job deleted successfully"
}
```

---

## Application Endpoints

### Apply for Job

- **Endpoint**: `POST /applications`
- **Auth**: Required
- **Body**:

```json
{
  "job_id": "ObjectId"
}
```

- **Response**: `201 Created`

```json
{
  "message": "Application submitted successfully",
  "application": {
    "_id": "...",
    "user_id": "...",
    "job_id": "...",
    "status": "Applied",
    "notes": "",
    "applied_date": "2026-01-19T...",
    "exam_roll_number": null
  }
}
```

### Get My Applications

- **Endpoint**: `GET /applications`
- **Auth**: Required
- **Query Parameters**:
  - `status` (string): Filter by status
  - `page` (number): Page number
  - `limit` (number): Items per page

- **Response**: `200 OK`

```json
{
  "applications": [
    {
      "_id": "...",
      "user_id": "...",
      "job_id": {
        "_id": "...",
        "title": "...",
        "department": "...",
        "job_status": "Open"
      },
      "status": "Applied",
      "notes": "",
      "applied_date": "2026-01-19T..."
    }
  ],
  "pagination": { ... }
}
```

### Update Application Status

- **Endpoint**: `PUT /applications/:application_id`
- **Auth**: Required
- **Body**:

```json
{
  "status": "Preparing",
  "notes": "Studying for exam",
  "exam_roll_number": "12345"
}
```

- **Response**: `200 OK`

### Delete Application

- **Endpoint**: `DELETE /applications/:application_id`
- **Auth**: Required
- **Response**: `200 OK`

---

## Favorites Endpoints

### Add to Favorites

- **Endpoint**: `POST /favorites`
- **Auth**: Required
- **Body**:

```json
{
  "job_id": "ObjectId"
}
```

- **Response**: `201 Created`

### Get My Favorites

- **Endpoint**: `GET /favorites`
- **Auth**: Required
- **Query Parameters**: `page`, `limit`
- **Response**: `200 OK`

```json
{
  "favorites": [
    {
      "_id": "...",
      "title": "...",
      "department": "..."
    }
  ],
  "pagination": { ... }
}
```

### Remove from Favorites

- **Endpoint**: `DELETE /favorites/:job_id`
- **Auth**: Required
- **Response**: `200 OK`

---

## Error Responses

### 400 Bad Request

```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized

```json
{
  "error": "No token provided"
}
```

### 403 Forbidden

```json
{
  "error": "Access denied"
}
```

### 404 Not Found

```json
{
  "error": "Job not found"
}
```

### 409 Conflict

```json
{
  "error": "Duplicate entry"
}
```

### 500 Internal Server Error

```json
{
  "error": "Internal Server Error"
}
```

---

## Rate Limiting (Future)

Rate limiting will be implemented with:

- 100 requests per 15 minutes per IP
- 1000 requests per hour per API key (for scrapers)

---

## WebSocket Events (Future)

Real-time notifications for:

- New job postings
- Application status updates
- Deadline reminders

---

## Webhook Endpoints (Future)

For scraper services to post job updates:

- `POST /webhooks/jobs/update`
- `POST /webhooks/notifications/send`
