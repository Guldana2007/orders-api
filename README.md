Orders API
Task 3 & Task 4 — Production Pagination & Filtering
1. Project Overview

This project implements a RESTful Orders Management API using Node.js and Express.

The API was initially developed in Task 3 and enhanced in Task 4 with:

Production-ready pagination

Server-side filtering

Input validation

Metadata response structure

Automated tests

GitHub feature branch workflow

GitHub Copilot was actively used during development.

2. Tech Stack

Node.js

Express.js

In-memory storage

Jest

Supertest

GitHub Copilot

3. Installation
npm install

4. Seed Sample Data

Generate 50 sample orders:

npm run seed

5. Run the Server
npm run dev


Server URL:

http://localhost:3000

6. API Endpoints
6.1 Health Check

GET /health

Example:

http://localhost:3000/health


Response:

{
  "status": "ok"
}

6.2 Create Order

POST /orders

Example PowerShell request:

Invoke-RestMethod `
  -Uri http://localhost:3000/orders `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"customer":"Dana","amount":1500,"status":"new"}'

6.3 List Orders (Pagination + Filtering)

GET /orders

Example:

http://localhost:3000/orders?page=1&limit=5

7. Pagination Parameters
Parameter	Description
page	Page number (default = 1)
limit	Items per page (default = 10, max = 100)
8. Filtering Parameters
Parameter	Description
status	Filter by order status
minAmount	Minimum order amount
maxAmount	Maximum order amount
startDate	Filter by start date (ISO format)
endDate	Filter by end date (ISO format)
9. Example with Filters
http://localhost:3000/orders?page=1&limit=5&status=new&minAmount=1000&startDate=2026-01-01T00:00:00.000Z

10. Example Response Structure
{
  "metadata": {
    "total": 12,
    "page": 1,
    "limit": 5,
    "totalPages": 3,
    "hasNext": true,
    "hasPrev": false
  },
  "data": []
}

11. Validation Rules

page must be >= 1

limit must be between 1 and 100

minAmount cannot be greater than maxAmount

Dates must be valid ISO format

Page cannot exceed totalPages

12. Running Tests
npm test


All tests must pass before pushing changes.

13. GitHub Workflow (Task 4)

Feature branch created: feature/task4-pagination

Production pagination implemented

Filtering with validation added

Metadata response improved

Tests added

Pull Request prepared for review

14. Task 4 Completion Summary

Task 4 enhanced the original Orders API with production-level pagination and filtering logic.

The implementation includes:

Offset-based pagination

Full metadata response

Robust validation

Edge case handling

Automated tests

Clean feature-branch workflow

All tests are passing successfully.

Final Status

Production-ready Orders API implemented.
Pagination and filtering fully functional.
Repository structured using proper Git workflow.