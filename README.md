# Orders API (Task 3) — Pagination + Filtering (GitHub Copilot)

## Stack
- Node.js + Express
- In-memory storage
- Jest + Supertest
- GitHub Copilot used during implementation

## Install
```bash
npm install
Seed 50 sample orders
npm run seed
Run (dev)
npm run dev
Health
GET http://localhost:3000/health

Response:

{ "status": "ok" }
Create order
POST http://localhost:3000/orders

PowerShell example
Invoke-RestMethod `
  -Uri http://localhost:3000/orders `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"customer":"Dana","amount":1500,"status":"new"}'
List orders (pagination + filtering)
GET http://localhost:3000/orders?page=1&limit=5

Filters
status: new|processing|paid|shipped|cancelled

minAmount, maxAmount

dateFrom, dateTo (ISO)

Example:
http://localhost:3000/orders?page=1&limit=5&status=paid&minAmount=1000&dateFrom=2026-01-01T00:00:00.000Z

Response:

{
  "page": 1,
  "limit": 5,
  "total": 12,
  "totalPages": 3,
  "offset": 0,
  "hasPrev": false,
  "hasNext": true,
  "data": []
}
Tests
npm test
npm run test:coverage

---

# 6) .github/copilot-instructions.md (создай файл)

```md
# Copilot Instructions (Task 3)
- Prefer simple, readable Express routes.
- Validate inputs for POST /orders and GET /orders query params.
- Implement server-side pagination (page, limit) and filters (status, amount range, date range).
- Keep responses consistent and JSON-only.
- Add Jest + Supertest tests for CRUD + pagination + filters + edge cases.