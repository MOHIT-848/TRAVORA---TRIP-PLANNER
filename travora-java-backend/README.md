# Travora Java Backend (Spring Boot + MySQL)

This project was created from your uploaded Gradle/Spring Boot starter files and adapted for Travora.

## Requirements
- JDK 21
- MySQL Server
- VS Code with Java extensions, or IntelliJ IDEA

## 1. Create the database
Run in MySQL:
```sql
CREATE DATABASE travora;
```

## 2. Configure database credentials
Edit `src/main/resources/application.properties`, or set environment variables:
- `DB_URL` (default `jdbc:mysql://localhost:3306/travora?createDatabaseIfNotExist=true`)
- `DB_USERNAME` (default `root`)
- `DB_PASSWORD` (your MySQL password)
- `JWT_SECRET` (use a strong Base64-encoded secret for real deployments)

## 3. Run
Windows:
```powershell
.\gradlew.bat bootRun
```
If the wrapper JAR is missing from your original starter, open the folder in VS Code and run:
```powershell
gradle bootRun
```
or regenerate the Gradle wrapper with an installed Gradle distribution.

Health check: `http://localhost:8080/api/health`

## API endpoints
- `POST /api/auth/register` body: `{"name":"Mohit","email":"mohit@example.com","password":"at-least-8-chars"}`
- `POST /api/auth/login` body: `{"email":"mohit@example.com","password":"at-least-8-chars"}`
- `GET /api/auth/me` with `Authorization: Bearer <token>`
- `GET /api/trips` with bearer token
- `POST /api/trips` with bearer token and body `{"title":"Summer break","destination":"Manali","startDate":"2026-12-10","endDate":"2026-12-14","budget":12000,"notes":"Mountains"}`
- `GET /api/trips/{id}`
- `PUT /api/trips/{id}`
- `DELETE /api/trips/{id}`

Each user can access only their own trips. Passwords are hashed with BCrypt; protected API routes use signed JWTs.

## React fetch example
```js
const API = "http://localhost:8080/api";

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const response = await fetch(`${API}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
```

## Scope / safety
This starter currently implements authentication and trip CRUD. Expenses, packing lists, and AI itinerary generation are not implemented in this Java version yet. It is a development starter; configure a production-grade secret, migrations, rate limiting, validation/error handling, and HTTPS before deployment. Do not commit secrets.
