# Day 10 – API Design (REST APIs & JSON:API)

## 📌 Topics Covered

Today I learned the fundamentals of API design, focusing on REST APIs and JSON:API.

### 1. REST APIs

- Understanding what an API is and why APIs are used.
- Understanding REST (Representational State Transfer).
- REST architectural principles:
  - Client-Server Architecture
  - Statelessness
  - Cacheability
  - Uniform Interface
  - Layered System
- Understanding resources and resource-based URLs.
- HTTP methods:
  - `GET` – Retrieve resources.
  - `POST` – Create resources.
  - `PUT` – Replace an existing resource.
  - `PATCH` – Partially update a resource.
  - `DELETE` – Delete a resource.
- HTTP status codes and their usage.
- Query parameters for filtering, sorting, and pagination.
- Designing clean and consistent REST endpoints.

### 2. JSON:API

- Understanding JSON:API and its purpose.
- Learning the standardized JSON response structure.
- Understanding important JSON:API fields:
  - `data`
  - `attributes`
  - `id`
  - `type`
  - `relationships`
  - `included`
  - `links`
  - `meta`
- Understanding how JSON:API standardizes resource representation.
- Difference between a conventional REST API response and a JSON:API response.

### 3. REST API vs JSON:API

| REST API | JSON:API |
|---|---|
| Architectural style | JSON-based API specification |
| Flexible response structure | Standardized response structure |
| Developers define response formats | Follows predefined conventions |
| Can return JSON, XML, etc. | Uses JSON |
| No mandatory JSON structure | Defines resource representation and relationships |

**Important:** JSON:API is not an alternative to REST. It is a specification that can be used to standardize JSON-based APIs.

## 💻 Practical Implementation

Designed REST API endpoints for a Task Management System.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a specific task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Replace a task |
| PATCH | `/tasks/:id` | Update specific task fields |
| DELETE | `/tasks/:id` | Delete a task |

Example query parameters:

`GET /tasks?sortBy=createdAt&order=desc`

Used query parameters to understand sorting and resource retrieval.

## 🎯 Key Takeaways

- REST is an architectural style for designing network-based APIs.
- Resources are identified using URLs.
- HTTP methods define the operations performed on resources.
- Proper HTTP status codes communicate the result of API requests.
- Query parameters help implement filtering, sorting, and pagination.
- JSON:API provides a standardized way to structure JSON responses.

## 📚 Learning Outcome

Gained an understanding of REST API design, resource-based endpoints, HTTP methods, status codes, query parameters, and JSON:API response conventions.