const Ticket = require('../models/Ticket');
const Event = require('../models/Event');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid'); // Add uuid? I'll use simple ID generation for now.
const nodemailer = require('nodemailer');

// Helper to generate a unique ticket ID
const generateTicketId = () => {
  return 'EVTLY-' + Math.random().toString(36).substring(2, 10).toUpperCase();
};

// @desc    Book / RSVP for an event
// @route   POST /api/tickets/book
const bookTicket = async (req, res) => {
  try {
    const { event_id } = req.body;
    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    // Check if user already booked
    const existingTicket = await Ticket.findOne({ event: event_id, user: req.user._id });
    if (existingTicket) {
      return res.status(400).json({ success: false, message: 'You have already RSVPed for this event' });
    }

    let status = 'confirmed';
    if (event.maxSeats > 0 && event.attendees.length >= event.maxSeats) {
        // Full, add to waitlist
        status = 'waitlisted';
        event.waitlist.push(req.user._id);
    } else {
        // Seat available
        event.attendees.push(req.user._id);
        if (event.maxSeats > 0) {
            event.seatsLeft = event.maxSeats - event.attendees.length;
        }
    }

    const ticketId = generateTicketId();
    
    // Generate QR code (simple data)
    const qrData = JSON.stringify({ ticketId, eventId: event._id, userId: req.user._id });
    const qrCode = await QRCode.toDataURL(qrData);

    const ticket = await Ticket.create({
      event: event_id,
      user: req.user._id,
      status,
      ticketType: event.isPaid ? 'paid' : 'free',
      paymentStatus: event.isPaid ? 'pending' : 'none',
      ticketId,
      qrCode
    });

    await event.save();
    
    // Send email notification? (placeholder)
    // sendRSVPEmail(req.user.email, event, ticket);

    res.status(201).json({ success: true, data: ticket });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's tickets
// @route   GET /api/tickets/my-tickets
const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user._id }).populate('event', 'title date location coverImage slug');
    res.json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get tickets for an event (Host only)
// @route   GET /api/tickets/event/:eventId
const getEventTickets = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    
    if (event.host.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    const tickets = await Ticket.find({ event: req.params.eventId }).populate('user', 'name email profileImage bio');
    res.json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Approve / Reject attendee (Host only)
// @route   PUT /api/tickets/manage/:ticketId
const manageAttendee = async (req, res) => {
    try {
        const { status } = req.body; // e.g., 'confirmed' or 'cancelled' or 'rejected'
        const ticket = await Ticket.findById(req.params.ticketId).populate('event');
        if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });

        if (ticket.event.host.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        ticket.status = status;
        await ticket.save();

        res.json({ success: true, data: ticket });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { bookTicket, getMyTickets, getEventTickets, manageAttendee };
