const db = require('../db/connection');
const cache = require('../utils/cache');
const { v4: uuidv4 } = require('uuid');

class RegistrationService {
  async registerForEvent(eventId, userData) {
    const { name, email } = userData;
    
    return await db.transaction(async (client) => {
      // Lock the event row to prevent race conditions
      const eventResult = await client.query(
        'SELECT id, name, event_date, remaining_seats FROM events WHERE id = $1 FOR UPDATE',
        [eventId]
      );

      if (eventResult.rows.length === 0) {
        throw new Error('Event not found');
      }

      const event = eventResult.rows[0];

      if (event.remaining_seats <= 0) {
        throw new Error('Event is full');
      }

      // Check for duplicate email registration
      const existingReg = await client.query(
        'SELECT id FROM registrations WHERE event_id = $1 AND email = $2',
        [eventId, email]
      );

      if (existingReg.rows.length > 0) {
        throw new Error('Email already registered for this event');
      }

      // Generate registration number
      const regNo = `NF2025-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

      // Insert registration
      const registrationResult = await client.query(
        'INSERT INTO registrations (event_id, name, email, reg_no) VALUES ($1, $2, $3, $4) RETURNING *',
        [eventId, name, email, regNo]
      );

      // Decrement remaining seats atomically
      await client.query(
        'UPDATE events SET remaining_seats = remaining_seats - 1 WHERE id = $1',
        [eventId]
      );

      const registration = registrationResult.rows[0];

      // Invalidate cache
      await cache.del(`event:${eventId}`);
      await cache.del('events:list');

      return {
        ...registration,
        event: {
          name: event.name,
          event_date: event.event_date
        }
      };
    });
  }

  async getRegistration(registrationId) {
    const result = await db.query(`
      SELECT r.*, e.name as event_name, e.event_date 
      FROM registrations r 
      JOIN events e ON r.event_id = e.id 
      WHERE r.id = $1
    `, [registrationId]);

    return result.rows[0] || null;
  }

  async getEventDetails(eventId) {
    const cacheKey = `event:${eventId}`;
    let event = await cache.get(cacheKey);

    if (!event) {
      const result = await db.query(
        'SELECT * FROM events WHERE id = $1',
        [eventId]
      );
      
      event = result.rows[0];
      if (event) {
        await cache.set(cacheKey, event, 60); // Cache for 1 minute
      }
    }

    return event;
  }
}

module.exports = new RegistrationService();