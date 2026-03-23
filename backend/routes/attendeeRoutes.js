const express = require('express');
const router = express.Router();
const { getAttendees, exportAttendees, checkInAttendee, getHostStats } = require('../controllers/attendeeController');
const { protect } = require('../middleware/authMiddleware');

router.get('/event/:eventId', protect, getAttendees);
router.get('/export/:eventId', protect, exportAttendees);
router.post('/check-in', protect, checkInAttendee);
router.get('/stats', protect, getHostStats);

module.exports = router;
