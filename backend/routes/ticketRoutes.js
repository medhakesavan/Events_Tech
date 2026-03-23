const express = require('express');
const router = express.Router();
const { bookTicket, getMyTickets, getEventTickets, manageAttendee } = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');

router.post('/book', protect, bookTicket);
router.get('/my-tickets', protect, getMyTickets);
router.get('/event/:eventId', protect, getEventTickets);
router.put('/manage/:ticketId', protect, manageAttendee);

module.exports = router;
