# Backend - Notion Fest 2025

Express.js API with PostgreSQL and Redis for the event registration system.

## Architecture

### Concurrency Safety Implementation

The system uses **explicit SQL transactions with row-level locks** to prevent race conditions:

```sql
BEGIN;
SELECT * FROM events WHERE id = $1 FOR UPDATE;  -- Lock row
-- Check remaining_seats > 0
INSERT INTO registrations (...);                -- Add registration
UPDATE events SET remaining_seats = remaining_seats - 1; -- Decrement atomically
COMMIT;
```

This ensures:
- **No overbooking**: Only one transaction can modify seat count at a time
- **Atomic operations**: Registration and seat decrement happen together
- **Data integrity**: Foreign key constraints prevent orphaned records

### Why This Approach?

1. **Row-level locking** prevents concurrent modifications
2. **Transactions** ensure atomicity (all-or-nothing)
3. **Database constraints** enforce business rules at the data layer
4. **Graceful error handling** for edge cases

## Setup

1. Copy environment variables:
```bash
cp .env.example .env
```

2. Set your database URL in `.env`:
```
DATABASE_URL=postgresql://username:password@host:port/dbname
PORT=3002
```

3. Install dependencies:
```bash
npm install
```

4. Initialize database:
```bash
# Run the schema.sql file in your PostgreSQL database
psql $DATABASE_URL -f src/db/schema.sql
```

5. Start the server:
```bash
npm run dev
```

## API Endpoints

### POST /api/register
Register for the event.

**Request:**
```json
{
  "eventId": "uuid",
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "registration": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "regNo": "NF2025-1234567890-ABCD",
    "event": {
      "name": "Notion Fest 2025",
      "event_date": "2025-06-15T10:00:00.000Z"
    }
  }
}
```

**Error Responses:**
- `409 Conflict`: Event is full
- `400 Bad Request`: Duplicate email or validation error
- `404 Not Found`: Event not found

### GET /api/event/:eventId
Get event details with remaining seats.

### GET /api/ticket/:registrationId
Get ticket information for QR code generation.

## Caching Strategy

- **In-memory cache**: Simple Map-based caching for event data
- **Cache invalidation**: On successful registration
- **TTL**: 60 seconds for event data
- **Limitations**: Cache is per-server instance (not shared across multiple servers)

## Error Handling

The system handles these edge cases:
- Simultaneous registrations for the last seat
- Database connection failures
- Duplicate email registrations
- Invalid input validation
- Cache failures (graceful degradation)

## Database Schema

See `src/db/schema.sql` for the complete schema with constraints and indexes.