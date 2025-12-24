# Notion Fest 2025 - Event Registration System

A production-grade, concurrency-safe event registration system built for high-traffic scenarios.

## Architecture Overview

```
User → Frontend (React) → Backend API (Express) → PostgreSQL
```

## Key Features

- **Concurrency Safety**: SQL transactions with row-level locks prevent overbooking
- **Data Integrity**: Atomic operations ensure seat count accuracy
- **Ticket Generation**: QR codes with PNG/PDF download
- **In-Memory Caching**: Fast event data retrieval

## Project Structure

```
/frontend - React application with Tailwind CSS
/backend  - Express.js API with PostgreSQL and Redis
```

## Architecture Decisions

### Why PostgreSQL?
- ACID compliance ensures data consistency
- Row-level locking prevents race conditions
- Foreign key constraints maintain referential integrity

### Concurrency Handling
Uses explicit SQL transactions with `SELECT ... FOR UPDATE` to:
1. Lock event row during registration
2. Atomically check/decrement remaining seats
3. Prevent overbooking under high concurrency

### Edge Cases Handled
- Simultaneous registrations for last seat
- Duplicate email registrations
- Database connection failures
- Cache invalidation on updates

## Setup Instructions

1. Set up environment variables (see backend/.env.example)
2. Install dependencies in both frontend and backend
3. Run database migrations
4. Start Redis server (optional)
5. Launch both applications

See individual README files in /frontend and /backend for detailed setup.