const express = require('express');
const router = express.Router();
const { createEvent, getEvents, getEventBySlug, updateEvent, deleteEvent, getMyEvents } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getEvents)
  .post(protect, createEvent);

router.get('/my-events', protect, getMyEvents);

router.route('/:id')
  .put(protect, updateEvent)
  .delete(protect, deleteEvent);

router.get('/slug/:slug', getEventBySlug);

module.exports = router;
