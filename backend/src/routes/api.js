const express = require('express');
const registrationController = require('../controllers/registrationController');

const router = express.Router();

// Registration endpoint
router.post('/register', registrationController.register.bind(registrationController));

// Get event details
router.get('/event/:eventId', registrationController.getEvent.bind(registrationController));

// Get ticket details
router.get('/ticket/:registrationId', registrationController.getTicket.bind(registrationController));

module.exports = router;