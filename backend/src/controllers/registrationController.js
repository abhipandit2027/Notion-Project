const registrationService = require('../services/registrationService');

class RegistrationController {
  async register(req, res) {
    try {
      const { eventId, name, email } = req.body;

      if (!eventId || !name || !email) {
        return res.status(400).json({
          error: 'Missing required fields: eventId, name, email'
        });
      }

      if (!email.includes('@')) {
        return res.status(400).json({
          error: 'Invalid email format'
        });
      }

      const registration = await registrationService.registerForEvent(eventId, {
        name: name.trim(),
        email: email.toLowerCase().trim()
      });

      res.status(200).json({
        success: true,
        registration: {
          id: registration.id,
          name: registration.name,
          email: registration.email,
          regNo: registration.reg_no,
          event: registration.event
        }
      });

    } catch (error) {
      console.error('Registration error:', error);

      if (error.message === 'Event not found') {
        return res.status(404).json({ error: 'Event not found' });
      }

      if (error.message === 'Event is full') {
        return res.status(409).json({ error: 'Event is full' });
      }

      if (error.message === 'Email already registered for this event') {
        return res.status(400).json({ error: 'Email already registered for this event' });
      }

      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getEvent(req, res) {
    try {
      const { eventId } = req.params;

      if (!eventId) {
        return res.status(400).json({ error: 'Event ID required' });
      }

      const event = await registrationService.getEventDetails(eventId);

      if (!event) {
        return res.status(404).json({ error: 'Event not found' });
      }

      res.json({
        id: event.id,
        name: event.name,
        eventDate: event.event_date,
        totalSeats: event.total_seats,
        remainingSeats: event.remaining_seats
      });

    } catch (error) {
      console.error('Get event error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getTicket(req, res) {
    try {
      const { registrationId } = req.params;

      if (!registrationId) {
        return res.status(400).json({ error: 'Registration ID required' });
      }

      const registration = await registrationService.getRegistration(registrationId);

      if (!registration) {
        return res.status(404).json({ error: 'Registration not found' });
      }

      res.json({
        id: registration.id,
        name: registration.name,
        email: registration.email,
        regNo: registration.reg_no,
        eventName: registration.event_name,
        eventDate: registration.event_date,
        qrData: registration.id // QR code will encode the registration ID
      });

    } catch (error) {
      console.error('Get ticket error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new RegistrationController();