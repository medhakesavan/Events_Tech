const Ticket = require('../models/Ticket');
const Event = require('../models/Event');
const User = require('../models/User');

// @desc    Get all attendees for an event (Host only)
// @route   GET /api/attendees/event/:eventId
const getAttendees = async (req, res) => {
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

// @desc    Export attendees as JSON
// @route   GET /api/attendees/export/:eventId
const exportAttendees = async (req, res) => {
    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
        
        if (event.host.toString() !== req.user._id.toString()) {
          return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const tickets = await Ticket.find({ event: req.params.eventId }).populate('user', 'name email');
        const attendeeData = tickets.map(t => ({
            name: t.user.name,
            email: t.user.email,
            ticketId: t.ticketId,
            status: t.status,
            ticketType: t.ticketType,
            checkedIn: t.checkedIn,
            createdAt: t.createdAt
        }));

        res.json({ success: true, data: attendeeData });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Check-in attendee
// @route   POST /api/attendees/check-in
const checkInAttendee = async (req, res) => {
    try {
        const { ticketId, eventId } = req.body;
        const ticket = await Ticket.findOne({ ticketId, event: eventId });
        if (!ticket) return res.status(404).json({ success: false, message: 'Ticket not found' });

        const event = await Event.findById(eventId);
        if (event.host.toString() !== req.user._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized host to check-in for this event' });
        }

        if (ticket.checkedIn) {
            return res.status(400).json({ success: false, message: 'Attendee already checked-in' });
        }

        ticket.checkedIn = true;
        await ticket.save();

        res.json({ success: true, message: 'Attendee checked-in successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Total stats for host
// @route   GET /api/attendees/stats
const getHostStats = async (req, res) => {
    try {
        const myEvents = await Event.find({ host: req.user._id });
        const eventIds = myEvents.map(e => e._id);
        
        const tickets = await Ticket.find({ event: { $in: eventIds } });
        
        const totalAttendees = tickets.length;
        const confirmedAttendees = tickets.filter(t => t.status === 'confirmed').length;
        const totalTicketsSold = tickets.filter(t => t.ticketType === 'paid').length;
        const totalRevenue = tickets.reduce((acc, t) => {
            if (t.ticketType === 'paid' && t.paymentStatus === 'completed') {
                return acc + (t.event.ticketPrice || 0);
            }
            return acc;
        }, 0);

        res.json({
            success: true,
            data: {
                totalEvents: myEvents.length,
                totalAttendees,
                confirmedAttendees,
                totalTicketsSold,
                totalRevenue
            }
        });
    } catch (error) {
        console.error('Stats Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getAttendees, exportAttendees, checkInAttendee, getHostStats };
