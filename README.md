# Node.js Users API

A minimal Express setup with health check and Users CRUD endpoints for testing.

## 🚀 Run

- Install dependencies: `npm install`
- Start the server: `npm start`
- Server listens at <http://localhost:3000/>

## Endpoints

- GET `/` — basic greeting
- GET `/api/health` — health check
- Users CRUD (in-memory):
  - GET `/api/users` — list users
  - GET `/api/users/:id` — get user by id
  - POST `/api/users` — create user (expects `{ "name": "Alice", "email": "alice@example.com" }`)
  - PUT `/api/users/:id` — replace user (expects `{ "name": "...", "email": "..." }`)
  - PATCH `/api/users/:id` — partial update (e.g. `{ "name": "New Name" }`)
  - DELETE `/api/users/:id` — delete user

## Quick Test with curl

- Create:
  ```
  curl -X POST http://localhost:3000/api/users \
    -H "Content-Type: application/json" \
    -d '{"name":"Alice","email":"alice@example.com"}'
  ```
- List:
  ```
  curl http://localhost:3000/api/users
  ```
- Get by id:
  ```
  curl http://localhost:3000/api/users/1
  ```
- Update:
  ```
  curl -X PUT http://localhost:3000/api/users/1 \
    -H "Content-Type: application/json" \
    -d '{"name":"Alice Updated","email":"alice.updated@example.com"}'
  ```
- Partial update:
  ```
  curl -X PATCH http://localhost:3000/api/users/1 \
    -H "Content-Type: application/json" \
    -d '{"name":"Alice Patched"}'
  ```
- Delete:
  ```
  curl -X DELETE http://localhost:3000/api/users/1
  ```
